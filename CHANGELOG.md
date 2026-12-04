# Changelog

Notable changes to this project are documented here.

## [Unreleased]

- No changes yet.

## [1.2.2] - 2026-12-05

- Show "What's new" in the app's language (English or Vietnamese), and switch it right away when you change the language.
- Hide "Update now" in "What's new" when you already have the latest version.

### Tiếng Việt

- Bảng "Có gì mới" hiển thị theo ngôn ngữ của app (tiếng Việt hoặc tiếng Anh) và đổi ngay khi bạn chuyển ngôn ngữ.
- Ẩn nút "Cập nhật ngay" trong bảng "Có gì mới" khi bạn đã dùng phiên bản mới nhất.

## [1.2.1] - 2026-12-05

- Show the app name and version in the sidebar under Manage categories; the line below tells you whether you are on the latest version or a newer one is available, and clicking the app name shows what's new in this version.

### Tiếng Việt

- Tên app và phiên bản hiển thị ở thanh bên trái, dưới "Quản lý danh mục". Dòng bên dưới cho biết bạn đang dùng phiên bản mới nhất hay đã có phiên bản mới hơn. Bấm vào tên app để xem có gì mới trong phiên bản này.

## [1.2.0] - 2026-12-05

- Update in one click: the footer checks GitHub Releases, shows what's new, then downloads and installs the latest version (installer or portable) and restarts the app.
- Show "What's new" once after the app has been updated.
- Show the app name, version, and author with a "Check for new version" link at the bottom left.
- Switch between English and Vietnamese with the EN/VI toggle next to the light/dark switch.
- Apply Settings only when Save settings is pressed; closing Settings discards unsaved changes, and Reset fills the form with defaults to review before saving.
- Add web links (http/https) as items; they open in the default browser.
- Open, edit, pause/resume, or delete an item from its right-click menu (also Shift+F10 or the Menu key).
- Turn multi-select on or off from the list toolbar; select all and bulk delete appear only while it is on.
- Remember the last selected category and preselect it when adding an item.
- Update the Desktop shortcut only when its hotkey changes, so toggles save faster.

### Tiếng Việt

- Cập nhật bằng một chạm: app kiểm tra bản phát hành trên GitHub, hiển thị có gì mới, rồi tự tải, cài phiên bản mới nhất (bản cài đặt hoặc bản Portable) và khởi động lại.
- Hiển thị bảng "Có gì mới" một lần sau khi app được cập nhật.
- Hiển thị tên app, phiên bản, tác giả và liên kết "Kiểm tra phiên bản mới" ở góc dưới bên trái.
- Chuyển giữa tiếng Anh và tiếng Việt bằng nút EN/VI cạnh nút sáng/tối.
- Cài đặt chỉ được áp dụng khi nhấn Lưu cài đặt; đóng cửa sổ Cài đặt sẽ hủy thay đổi chưa lưu, còn Đặt lại chỉ điền giá trị mặc định vào form để bạn xem trước khi lưu.
- Thêm liên kết web (http/https) làm mục; mục này mở bằng trình duyệt mặc định.
- Mở, sửa, tạm dừng/tiếp tục hoặc xóa một mục từ menu chuột phải (hoặc Shift+F10, phím Menu).
- Bật/tắt chọn nhiều mục trên thanh công cụ danh sách; Chọn tất cả và Xóa hàng loạt chỉ hiện khi đang bật.
- Ghi nhớ danh mục đã chọn gần nhất và chọn sẵn danh mục đó khi thêm mục.
- Chỉ cập nhật shortcut trên Desktop khi phím tắt thay đổi, nhờ vậy các nút bật/tắt lưu nhanh hơn.

## [1.1.0] - 2026-10-15

- Add a Windows desktop rebuild with an NSIS installer and portable ZIP package.
- Add category-first navigation, English/Vietnamese UI, pane/dropdown category views, and drag-reordering.
- Add local file/folder/AHK management, bulk selection and deletion, and double-click to open or run.
- Keep entries in the All view when their category is deleted; protect All from deletion.
- Add AutoHotkey readiness guidance, run/pause status, activity history, and CPU/memory/GPU footer metrics.
- Add desktop settings, GitHub release checks, and hide background console windows.

## [1.0.0] - 2026-10-09

- Prepare the initial public launcher release.
- Add launcher entry search, category filtering, and management.
- Add support for launching AutoHotkey scripts and opening file or folder shortcuts.
- Add theme and global hotkey settings.
- Keep runtime configuration and activity logs local to the user's machine.
