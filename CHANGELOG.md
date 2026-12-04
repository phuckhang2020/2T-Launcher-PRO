# Changelog

Notable changes to this project are documented here.

## [Unreleased]

- No changes yet.

## [1.2.1] - 2026-12-05

- Show the app name and version in the sidebar under Manage categories; the line below tells you whether you are on the latest version or a newer one is available, and clicking the app name shows what's new in this version.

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
