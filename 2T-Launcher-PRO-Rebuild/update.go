package main

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"time"

	wailsruntime "github.com/wailsapp/wails/v2/pkg/runtime"
)

const (
	installModeInstaller = "installer"
	installModePortable  = "portable"
	maxUpdateSize        = 300 * 1024 * 1024
)

var allowedUpdateHosts = map[string]bool{
	"github.com":                           true,
	"objects.githubusercontent.com":        true,
	"release-assets.githubusercontent.com": true,
}

// detectInstallMode reports "installer" when the executable sits in a folder created by
// the NSIS installer (which writes uninstall.exe next to it), and "portable" otherwise.
func detectInstallMode(executable string) string {
	if _, err := os.Stat(filepath.Join(filepath.Dir(executable), "uninstall.exe")); err == nil {
		return installModeInstaller
	}
	return installModePortable
}

func currentInstallMode() string {
	executable, err := os.Executable()
	if err != nil {
		return installModePortable
	}
	return detectInstallMode(executable)
}

func selectUpdateAsset(assets []githubAsset, mode string) githubAsset {
	suffix := "-portable.zip"
	if mode == installModeInstaller {
		suffix = "-setup.exe"
	}
	for _, asset := range assets {
		if strings.HasSuffix(strings.ToLower(asset.Name), suffix) {
			return asset
		}
	}
	return githubAsset{}
}

func isAllowedUpdateURL(raw string) bool {
	parsed, err := url.Parse(raw)
	return err == nil && parsed.Scheme == "https" && allowedUpdateHosts[strings.ToLower(parsed.Hostname())]
}

// InstallUpdate downloads the latest release asset that matches how the app was
// installed, hands it to a hidden helper script, and quits so the files can be replaced.
// The helper restarts the app when it finishes.
func (a *App) InstallUpdate() error {
	if runtime.GOOS != "windows" {
		return errors.New("tự cập nhật chỉ được hỗ trợ trên Windows")
	}
	if a.ctx == nil {
		return errors.New("ứng dụng chưa khởi động")
	}
	info, err := a.CheckForUpdates()
	if err != nil {
		return err
	}
	if !info.UpdateAvailable {
		return errors.New("bạn đang dùng phiên bản mới nhất")
	}
	if info.AssetURL == "" {
		return errors.New("bản phát hành không có gói cập nhật phù hợp")
	}
	executable, err := os.Executable()
	if err != nil {
		return fmt.Errorf("không lấy được đường dẫn ứng dụng: %w", err)
	}
	workDir := filepath.Join(os.TempDir(), "2T-Launcher-PRO-update")
	if err := os.RemoveAll(workDir); err != nil {
		return fmt.Errorf("không thể dọn thư mục cập nhật: %w", err)
	}
	if err := os.MkdirAll(workDir, 0o700); err != nil {
		return err
	}
	assetPath := filepath.Join(workDir, filepath.Base(info.AssetName))
	if err := a.downloadUpdate(info.AssetURL, assetPath); err != nil {
		return err
	}
	if err := a.markVersionSeen(); err != nil {
		return err
	}
	scriptPath := filepath.Join(workDir, "apply-update.ps1")
	if err := os.WriteFile(scriptPath, []byte(applyUpdateScript), 0o600); err != nil {
		return err
	}
	command := exec.Command("powershell.exe", "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", scriptPath)
	hideConsoleWindow(command)
	command.Env = append(os.Environ(),
		"TWO_T_UPDATE_MODE="+info.InstallMode,
		"TWO_T_UPDATE_ASSET="+assetPath,
		"TWO_T_TARGET_EXE="+executable,
		"TWO_T_PARENT_PID="+strconv.Itoa(os.Getpid()),
	)
	if err := command.Start(); err != nil {
		return fmt.Errorf("không thể khởi động trình cập nhật: %w", err)
	}
	_ = command.Process.Release()
	wailsruntime.EventsEmit(a.ctx, "update:progress", map[string]any{"stage": "restarting", "percent": 100})
	go func() {
		time.Sleep(400 * time.Millisecond)
		wailsruntime.Quit(a.ctx)
	}()
	return nil
}

func (a *App) downloadUpdate(source, destination string) error {
	if !isAllowedUpdateURL(source) {
		return errors.New("địa chỉ tải cập nhật không hợp lệ")
	}
	client := &http.Client{
		Timeout: 5 * time.Minute,
		CheckRedirect: func(request *http.Request, via []*http.Request) error {
			if len(via) > 5 || !isAllowedUpdateURL(request.URL.String()) {
				return errors.New("chuyển hướng tải cập nhật không hợp lệ")
			}
			return nil
		},
	}
	requestContext, cancel := context.WithTimeout(context.Background(), 5*time.Minute)
	defer cancel()
	request, err := http.NewRequestWithContext(requestContext, http.MethodGet, source, nil)
	if err != nil {
		return err
	}
	request.Header.Set("User-Agent", "2T-Launcher-PRO")
	response, err := client.Do(request)
	if err != nil {
		return fmt.Errorf("không thể tải bản cập nhật: %w", err)
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		return fmt.Errorf("tải bản cập nhật thất bại: HTTP %d", response.StatusCode)
	}
	if response.ContentLength > maxUpdateSize {
		return errors.New("gói cập nhật quá lớn")
	}
	file, err := os.OpenFile(destination, os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0o600)
	if err != nil {
		return err
	}
	defer file.Close()
	progress := &progressWriter{total: response.ContentLength, emit: func(percent int) {
		if a.ctx != nil {
			wailsruntime.EventsEmit(a.ctx, "update:progress", map[string]any{"stage": "downloading", "percent": percent})
		}
	}}
	written, err := io.Copy(io.MultiWriter(file, progress), io.LimitReader(response.Body, maxUpdateSize+1))
	if err != nil {
		return fmt.Errorf("không thể tải bản cập nhật: %w", err)
	}
	if written > maxUpdateSize {
		return errors.New("gói cập nhật quá lớn")
	}
	return file.Close()
}

type progressWriter struct {
	total   int64
	written int64
	last    int
	emit    func(int)
}

func (writer *progressWriter) Write(data []byte) (int, error) {
	writer.written += int64(len(data))
	if writer.total > 0 {
		percent := int(writer.written * 100 / writer.total)
		if percent != writer.last {
			writer.last = percent
			writer.emit(percent)
		}
	}
	return len(data), nil
}

// MarkVersionSeen records the running version so the "What's new" panel is shown only
// once after an update.
func (a *App) MarkVersionSeen() error {
	return a.markVersionSeen()
}

func (a *App) markVersionSeen() error {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.settings.LastSeenVersion == AppVersion {
		return nil
	}
	settings := a.settings
	settings.LastSeenVersion = AppVersion
	if err := a.writeSettings(settings); err != nil {
		return err
	}
	a.settings = settings
	return nil
}

// applyUpdateScript waits for the launcher to exit, installs the downloaded package,
// and starts the launcher again. If installing fails (for example, the UAC prompt is
// declined), the existing version is started instead.
const applyUpdateScript = `$ErrorActionPreference = 'Stop'
$mode = $env:TWO_T_UPDATE_MODE
$asset = $env:TWO_T_UPDATE_ASSET
$target = $env:TWO_T_TARGET_EXE
$parentId = [int]$env:TWO_T_PARENT_PID
try { Wait-Process -Id $parentId -Timeout 60 -ErrorAction SilentlyContinue } catch {}
Start-Sleep -Milliseconds 500
try {
  if ($mode -eq 'installer') {
    $installDir = Split-Path -Parent $target
    Start-Process -FilePath $asset -ArgumentList @('/S', "/D=$installDir") -Verb RunAs -Wait
  } else {
    $extractDir = Join-Path (Split-Path -Parent $asset) 'portable'
    if (Test-Path $extractDir) { Remove-Item $extractDir -Recurse -Force }
    Expand-Archive -Path $asset -DestinationPath $extractDir -Force
    $newExe = Get-ChildItem -Path $extractDir -Filter '*.exe' -Recurse | Select-Object -First 1
    if (-not $newExe) { throw 'The update package does not contain an executable.' }
    $copied = $false
    for ($attempt = 0; $attempt -lt 20 -and -not $copied; $attempt++) {
      try { Copy-Item -LiteralPath $newExe.FullName -Destination $target -Force; $copied = $true } catch { Start-Sleep -Milliseconds 500 }
    }
  }
} catch {}
Start-Process -FilePath $target
`
