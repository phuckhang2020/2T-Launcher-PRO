import './style.css';

const defaults = {
	hotkey: 'CTRL+SHIFT+O',
	theme: 'Default',
	mode: 'light',
	scriptFolder: '',
	ahkExePath: '',
	categoryDisplay: 'pane',
	language: 'vi',
	categorySortingEnabled: false,
};
const defaultCategories = ['SAP', 'Excel', 'Outlook', 'File Management', 'Power BI', 'Utility'];
const translations = {
	vi: {
		checkingUpdates: 'Đang kiểm tra…', onLatestVersion: 'Bạn đang dùng phiên bản mới nhất', newVersionAvailable: 'Đã có phiên bản mới', checkFailedRetry: 'Không kiểm tra được — Thử lại', viewWhatsNew: 'Xem có gì mới trong phiên bản này', updateAction: 'Cập nhật', whatsNew: 'Có gì mới', whatsNewIn: 'Có gì mới trong', updateNow: 'Cập nhật ngay', later: 'Để sau', close: 'Đóng', downloading: 'Đang tải bản cập nhật', restartingForUpdate: 'Đang cài đặt và khởi động lại…', updateInstallFailed: 'Không thể cập nhật', updatedTo: 'Đã cập nhật lên', noReleaseNotes: 'Bản phát hành này chưa có ghi chú.', applyOnSave: 'Đã khôi phục mặc định trong biểu mẫu. Nhấn Lưu cài đặt để áp dụng.', switchLanguage: 'Switch to English', currentVersionLabel: 'đang dùng', workspace: 'Workspace', notice: 'THÔNG BÁO', noticeTitle: 'Thông báo', categories: 'DANH MỤC', manageCategories: 'Quản lý danh mục', addItem: 'Thêm mục', itemLocation: 'File, thư mục hoặc link', itemLocationPlaceholder: 'Dán URL http(s) hoặc chọn đường dẫn', multiSelectOn: 'Bật chọn nhiều mục', multiSelectOff: 'Tắt chọn nhiều mục',
		nameDescription: 'TÊN / MÔ TẢ', category: 'DANH MỤC', path: 'ĐƯỜNG DẪN', actions: 'THAO TÁC', all: 'Tất cả', items: 'Các mục', searchPlaceholder: 'Tìm theo tên hoặc mô tả...',
		history: 'Lịch sử', ahkIdle: 'AHK sẵn sàng', memory: 'Memory', preferences: 'TÙY CHỈNH ỨNG DỤNG', settings: 'Cài đặt', settingsSubtitle: 'Tùy chỉnh cách mở ứng dụng và giao diện.', open: 'Mở', edit: 'Sửa', delete: 'Xóa', addAction: 'Thêm', editAction: 'Sửa', deleteAction: 'Xóa', runAction: 'Chạy',
		appHotkey: 'Phím tắt mở ứng dụng', desktopHotkeyHelp: 'Thiết lập tổ hợp phím trên shortcut Desktop.', keyCombination: 'Tổ hợp phím', appearance: 'Màu sắc giao diện', accentHelp: 'Chọn màu nhấn cho điều hướng và thao tác.',
		chooseAccent: 'Chọn màu giao diện', default: 'Mặc định', blue: 'Xanh', orange: 'Cam sáng', defaultScriptFolder: 'Thư mục script mặc định', defaultScriptFolderHelp: 'Thư mục mở sẵn khi thêm file.', scriptFolderPath: 'Đường dẫn thư mục script', browse: 'Duyệt',
		ahkHelp: 'Chọn executable để chạy script AHK.', ahkExecutablePath: 'Đường dẫn AutoHotkey executable', chooseAhk: 'Chọn AHK', categoryDisplay: 'Hiển thị danh mục', categoryDisplayHelp: 'Chọn kiểu điều hướng danh mục.', displayMode: 'Kiểu hiển thị', paneMode: 'Pane bên trái', dropdownMode: 'Danh sách thả xuống',
		resetApp: 'Đặt lại ứng dụng', resetHelp: 'Khôi phục cài đặt mặc định. Mục và danh mục không bị xóa.', resetSettings: 'Đặt lại cài đặt', confirmResetSettings: 'Khôi phục cài đặt mặc định? Danh sách script và dữ liệu sẽ được giữ nguyên.', saveSettings: 'Lưu cài đặt',
		itemName: 'Tên mục', description: 'Mô tả', fileOrFolder: 'File hoặc thư mục', file: 'File', folder: 'Thư mục', cancel: 'Huỷ', save: 'Lưu', restoreDefaults: 'Khôi phục', categoryName: 'Tên danh mục mới', add: 'Thêm', activity: 'HOẠT ĐỘNG', timeFrame: 'Khoảng thời gian', last24h: '24 giờ qua', last7d: '7 ngày qua', last30d: '30 ngày qua', allTime: 'Tất cả',
		ahkRunning: 'AHK đang chạy', ahkPaused: 'AHK tạm dừng', ahkError: 'AHK lỗi', ahkNotReady: 'AHK chưa sẵn sàng', ahkNotReadyTitle: 'AutoHotkey chưa sẵn sàng', ahkNotReadyHelp: 'Để chạy script AHK, hãy tải AutoHotkey mới nhất từ trang chủ rồi chọn file executable trong Cài đặt.', downloadAhk: 'Tải AutoHotkey', pause: 'Tạm dừng', resume: 'Tiếp tục', noHistory: 'Chưa có hoạt động trong khoảng thời gian này.', updateAvailable: 'Đã có phiên bản mới', updateFailed: 'Không thể kiểm tra cập nhật', settingsSaved: 'Đã lưu cài đặt.', selectItem: 'Chọn mục', selectAllItems: 'Chọn tất cả mục đang hiển thị', deleteSelectedItems: 'Xóa mục đã chọn', deleteSelectedCategories: 'Xóa danh mục đã chọn', selectAllCategories: 'Chọn tất cả danh mục', protectedAllCategory: 'Không thể xóa', selectedCount: 'đã chọn', confirmDeleteItems: 'Xóa các mục đã chọn khỏi danh sách? File gốc sẽ không bị xóa.', confirmDeleteCategories: 'Xóa các danh mục đã chọn?', doubleClickToRun: 'Nhấp đúp để chạy/mở',
	},
	en: {
		checkingUpdates: 'Checking…', onLatestVersion: "You're on the latest version", newVersionAvailable: 'New version', checkFailedRetry: "Couldn't check — Retry", viewWhatsNew: "See what's new in this version", updateAction: 'Update', whatsNew: "What's new", whatsNewIn: "What's new in", updateNow: 'Update now', later: 'Later', close: 'Close', downloading: 'Downloading update', restartingForUpdate: 'Installing and restarting…', updateInstallFailed: 'Could not update', updatedTo: 'Updated to', noReleaseNotes: 'This release has no notes yet.', applyOnSave: 'Defaults restored in the form. Press Save settings to apply.', switchLanguage: 'Chuyển sang tiếng Việt', currentVersionLabel: 'current', workspace: 'Workspace', notice: 'NOTICE', noticeTitle: 'Notice', categories: 'CATEGORIES', manageCategories: 'Manage categories', addItem: 'Add item', itemLocation: 'File, folder, or link', itemLocationPlaceholder: 'Paste an HTTP(S) URL or choose a path', multiSelectOn: 'Enable multi-select', multiSelectOff: 'Disable multi-select',
		nameDescription: 'NAME / DESCRIPTION', category: 'CATEGORY', path: 'PATH', actions: 'ACTIONS', all: 'All', items: 'Items', searchPlaceholder: 'Search by name or description...',
		history: 'History', ahkIdle: 'AHK ready', memory: 'Memory', preferences: 'PREFERENCES', settings: 'Settings', settingsSubtitle: 'Configure app launch and appearance.', open: 'Open', edit: 'Edit', delete: 'Delete', addAction: 'Added', editAction: 'Edited', deleteAction: 'Removed', runAction: 'Opened/ran',
		appHotkey: 'Application shortcut', desktopHotkeyHelp: 'Set the keyboard shortcut on the Desktop link.', keyCombination: 'Key combination', appearance: 'Appearance', accentHelp: 'Choose the accent used for navigation and actions.',
		chooseAccent: 'Choose accent color', default: 'Default', blue: 'Blue', orange: 'Orange', defaultScriptFolder: 'Default script folder', defaultScriptFolderHelp: 'Folder opened when adding a file.', scriptFolderPath: 'Script folder path', browse: 'Browse',
		ahkHelp: 'Select the executable used to run AHK scripts.', ahkExecutablePath: 'AutoHotkey executable path', chooseAhk: 'Select AHK', categoryDisplay: 'Category display', categoryDisplayHelp: 'Choose how category navigation is shown.', displayMode: 'Display mode', paneMode: 'Left pane', dropdownMode: 'Dropdown list',
		resetApp: 'Reset application', resetHelp: 'Restore default settings. Items and categories are kept.', resetSettings: 'Reset settings', confirmResetSettings: 'Restore default settings? Your scripts and data will be kept.', saveSettings: 'Save settings',
		itemName: 'Item name', description: 'Description', fileOrFolder: 'File or folder', file: 'File', folder: 'Folder', cancel: 'Cancel', save: 'Save', restoreDefaults: 'Restore', categoryName: 'New category name', add: 'Add', activity: 'ACTIVITY', timeFrame: 'Time frame', last24h: 'Last 24 hours', last7d: 'Last 7 days', last30d: 'Last 30 days', allTime: 'All time',
		ahkRunning: 'AHK running', ahkPaused: 'AHK paused', ahkError: 'AHK error', ahkNotReady: 'AHK not ready', ahkNotReadyTitle: 'AutoHotkey is not ready', ahkNotReadyHelp: 'To run an AHK script, download the latest AutoHotkey release from its homepage, then select the executable in Settings.', downloadAhk: 'Download AutoHotkey', pause: 'Pause', resume: 'Resume', noHistory: 'No activity in this time frame.', updateAvailable: 'A new version is available', updateFailed: 'Could not check for updates', settingsSaved: 'Settings saved.', selectItem: 'Select item', selectAllItems: 'Select all visible items', deleteSelectedItems: 'Delete selected items', deleteSelectedCategories: 'Delete selected categories', selectAllCategories: 'Select all categories', protectedAllCategory: 'Cannot be deleted', selectedCount: 'selected', confirmDeleteItems: 'Remove selected items from the list? Original files will not be deleted.', confirmDeleteCategories: 'Delete selected categories?', doubleClickToRun: 'Double-click to run/open',
	},
};
const appApi = window.go?.main?.App;
const settingsDialog = document.querySelector('#settings-dialog');
const historyDialog = document.querySelector('#history-dialog');
const settingsMessage = document.querySelector('#settings-message');
const hotkeyInput = document.querySelector('#hotkey-setting');
const folderInput = document.querySelector('#script-folder-setting');
const ahkExeInput = document.querySelector('#ahk-exe-setting');
const darkModeInput = document.querySelector('#header-dark-mode');
const categoryDisplayInput = document.querySelector('#category-display-setting');
const languageToggle = document.querySelector('#language-toggle');
const whatsNewDialog = document.querySelector('#whats-new-dialog');
const checkUpdatesButton = document.querySelector('#check-updates-button');
const appInfoButton = document.querySelector('#app-info-button');
const installUpdateButton = document.querySelector('#install-update-button');
const categoryDropdown = document.querySelector('#category-dropdown');
const itemContextMenu = document.querySelector('#item-context-menu');
const itemDialog = document.querySelector('#item-dialog');
const categoryDialog = document.querySelector('#category-dialog');
const itemForm = document.querySelector('#item-form');
const categoryForm = document.querySelector('#category-form');
const itemError = document.querySelector('#item-error');
const categoryError = document.querySelector('#category-error');
const ahkGuideDialog = document.querySelector('#ahk-guide-dialog');
const confirmDialog = document.querySelector('#confirm-dialog');

let currentSettings = { ...defaults };
let currentLibrary = { items: [], categories: [...defaultCategories] };
let selectedCategory = '';
const selectedItemIds = new Set();
const selectedCategoryNames = new Set();
let visibleItemIds = [];
let multiSelectMode = false;
let contextMenuItem = null;
let toastTimer;
let latestUpdate = null;
let updateState = 'checking';
let whatsNewState = null;
let appVersion = '';

function t(key) {
	return translations[currentSettings.language]?.[key] || translations.vi[key] || key;
}

function applyLanguage() {
	document.documentElement.lang = currentSettings.language === 'en' ? 'en' : 'vi';
	document.querySelectorAll('[data-i18n]').forEach((element) => {
		element.textContent = t(element.dataset.i18n);
	});
	document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
		element.placeholder = t(element.dataset.i18nPlaceholder);
	});
	const title = selectedCategory || t('all');
	document.querySelector('#page-title').textContent = title;
	document.querySelector('#workspace-title').textContent = title;
	document.querySelector('#library-title').textContent = t('items');
	document.querySelector('#settings-button').title = t('settings');
	languageToggle.setAttribute('aria-pressed', String(currentSettings.language === 'en'));
	languageToggle.dataset.language = currentSettings.language;
	languageToggle.title = t('switchLanguage');
	languageToggle.setAttribute('aria-label', t('switchLanguage'));
	renderUpdateButton();
	// Re-render an open "What's new" panel in the new language (not while an update is installing).
	if (whatsNewDialog?.open && whatsNewState && !installUpdateButton.disabled) openWhatsNew(whatsNewState.release, whatsNewState.offerUpdate);
	document.querySelector('#header-dark-mode').parentElement.title = currentSettings.language === 'en' ? 'Toggle light/dark appearance' : 'Chuyển giao diện sáng/tối';
}

async function loadSettings() {
	try {
		if (appApi?.GetSettings) {
			currentSettings = { ...defaults, ...(await appApi.GetSettings()) };
		} else {
			currentSettings = { ...defaults, ...JSON.parse(localStorage.getItem('2t-launcher-settings') || '{}') };
		}
	} catch {
		currentSettings = { ...defaults };
		showMessage('Không đọc được cài đặt; đang dùng giá trị mặc định.', true);
	}
	applySettingsToForm();
	applyTheme();
	applyCategoryDisplay();
	applyLanguage();
	renderLibrary();
}

function applySettingsToForm() {
	hotkeyInput.value = currentSettings.hotkey;
	folderInput.value = currentSettings.scriptFolder;
	ahkExeInput.value = currentSettings.ahkExePath || '';
	darkModeInput.checked = currentSettings.mode === 'dark';
	categoryDisplayInput.value = currentSettings.categoryDisplay;
	document.querySelector('#category-sort-toggle').setAttribute('aria-pressed', String(currentSettings.categorySortingEnabled));
	document.querySelector('#category-sort-toggle').classList.toggle('enabled', currentSettings.categorySortingEnabled);
	document.querySelectorAll('input[name="theme-setting"]').forEach((input) => {
		input.checked = input.value === currentSettings.theme;
	});
}

function applyTheme() {
	const root = document.documentElement;
	root.dataset.theme = currentSettings.theme.toLowerCase();
	root.dataset.mode = currentSettings.mode;
	document.querySelector('meta[name="theme-color"]').content = currentSettings.mode === 'dark' ? '#202226' : '#f2f2f3';
	darkModeInput.checked = currentSettings.mode === 'dark';
}

function collectSettings() {
	return {
		hotkey: hotkeyInput.value,
		theme: document.querySelector('input[name="theme-setting"]:checked')?.value || defaults.theme,
		mode: currentSettings.mode,
		scriptFolder: folderInput.value.trim(),
		ahkExePath: ahkExeInput.value.trim(),
		categoryDisplay: categoryDisplayInput.value,
		language: currentSettings.language,
		categorySortingEnabled: currentSettings.categorySortingEnabled,
	};
}

function showMessage(message, isError = false) {
	settingsMessage.textContent = message;
	settingsMessage.dataset.state = isError ? 'error' : 'success';
}

async function loadLibrary() {
	try {
		if (appApi?.GetLibrary) {
			currentLibrary = await appApi.GetLibrary();
		} else {
			currentLibrary = JSON.parse(localStorage.getItem('2t-launcher-library') || 'null') || {
				items: [],
				categories: [...defaultCategories],
			};
		}
		currentLibrary.items ||= [];
		currentLibrary.categories ||= [...defaultCategories];
		const rememberedCategory = localStorage.getItem('2t-launcher-last-category') || '';
		selectedCategory = currentLibrary.categories.includes(rememberedCategory) ? rememberedCategory : '';
	} catch (error) {
		currentLibrary = { items: [], categories: [...defaultCategories] };
		showToast(error?.message || 'Không thể tải thư viện.', true);
	}
	renderLibrary();
}

function saveFallbackLibrary() {
	localStorage.setItem('2t-launcher-library', JSON.stringify(currentLibrary));
}

function renderLibrary() {
	renderCategories();
	renderCategorySelect();
	renderCategoryManager();
	renderItems();
}

function renderCategories() {
	const categoryList = document.querySelector('#category-list');
	categoryList.replaceChildren();
	categoryList.append(createCategoryButton('', t('all'), currentLibrary.items.length, 'blue'));
	categoryDropdown.replaceChildren();
	categoryDropdown.add(new Option(t('all'), ''));
	currentLibrary.categories.forEach((category, index) => {
		const count = currentLibrary.items.filter((item) => item.category === category).length;
		categoryList.append(createCategoryButton(category, category, count, ['violet', 'green', 'orange', 'slate', 'cyan', 'pink'][index % 6]));
		categoryDropdown.add(new Option(category, category));
	});
	categoryDropdown.value = selectedCategory;
}

function createCategoryButton(value, label, count, color) {
	const button = document.createElement('button');
	button.className = `category-item${selectedCategory === value ? ' active' : ''}`;
	button.type = 'button';
	button.dataset.category = value;
	button.draggable = Boolean(value) && currentSettings.categorySortingEnabled;
	const dot = document.createElement('i');
	dot.className = `dot ${color}`;
	const name = document.createElement('span');
	name.textContent = label;
	const badge = document.createElement('span');
	badge.className = 'category-count';
	badge.textContent = String(count);
	button.append(dot, name, badge);
	button.addEventListener('click', () => selectCategory(value));
	button.addEventListener('dragstart', (event) => {
		if (!currentSettings.categorySortingEnabled || !value) {
			event.preventDefault();
			return;
		}
		event.dataTransfer.setData('text/category', value);
		event.dataTransfer.effectAllowed = 'move';
	});
	button.addEventListener('dragover', (event) => {
		if (currentSettings.categorySortingEnabled && value) {
			event.preventDefault();
			event.dataTransfer.dropEffect = 'move';
		}
	});
	button.addEventListener('drop', (event) => {
		event.preventDefault();
		const source = event.dataTransfer.getData('text/category');
		if (source && value && source !== value) reorderCategories(source, value);
	});
	return button;
}

function selectCategory(category) {
	selectedCategory = category;
	localStorage.setItem('2t-launcher-last-category', category);
	document.querySelector('#page-title').textContent = category || t('all');
	document.querySelector('#workspace-title').textContent = category || t('all');
	categoryDropdown.value = category;
	renderLibrary();
}

function applyCategoryDisplay() {
	const display = currentSettings.categoryDisplay === 'dropdown' ? 'dropdown' : 'pane';
	const sidebar = document.querySelector('.sidebar');
	sidebar.dataset.categoryDisplay = display;
	sidebar.classList.toggle('sorting-categories', currentSettings.categorySortingEnabled);
	categoryDropdown.hidden = display !== 'dropdown' || currentSettings.categorySortingEnabled;
}

async function reorderCategories(source, target) {
	const nextCategories = [...currentLibrary.categories];
	const sourceIndex = nextCategories.indexOf(source);
	const targetIndex = nextCategories.indexOf(target);
	if (sourceIndex < 0 || targetIndex < 0) return;
	nextCategories.splice(targetIndex, 0, ...nextCategories.splice(sourceIndex, 1));
	try {
		if (appApi?.ReorderCategories) await appApi.ReorderCategories(nextCategories);
		else {
			currentLibrary.categories = nextCategories;
			saveFallbackLibrary();
		}
		await loadLibrary();
		showToast(currentSettings.language === 'en' ? 'Category order updated.' : 'Đã cập nhật thứ tự danh mục.');
	} catch (error) {
		showToast(error?.message || 'Không thể sắp xếp danh mục.', true);
	}
}

function renderCategorySelect() {
	const select = document.querySelector('#item-category');
	const previous = select.value;
	select.replaceChildren();
	select.add(new Option(t('all'), ''));
	currentLibrary.categories.forEach((category) => {
		const option = document.createElement('option');
		option.value = category;
		option.textContent = category;
		select.append(option);
	});
	select.value = currentLibrary.categories.includes(previous) ? previous : '';
}

function renderCategoryManager() {
	const list = document.querySelector('#category-manager-list');
	list.replaceChildren();
	const allRow = document.createElement('div');
	allRow.className = 'category-manager-row protected-category-row';
	const protectedCheckbox = document.createElement('input');
	protectedCheckbox.type = 'checkbox';
	protectedCheckbox.disabled = true;
	protectedCheckbox.setAttribute('aria-label', t('all'));
	const allName = document.createElement('strong');
	allName.textContent = t('all');
	const protectedLabel = document.createElement('span');
	protectedLabel.className = 'protected-category-label';
	protectedLabel.textContent = t('protectedAllCategory');
	allRow.append(protectedCheckbox, allName, protectedLabel);
	list.append(allRow);
	currentLibrary.categories.forEach((category) => {
		const row = document.createElement('div');
		row.className = 'category-manager-row';
		const checkbox = document.createElement('input');
		checkbox.type = 'checkbox';
		checkbox.className = 'category-select-checkbox';
		checkbox.value = category;
		checkbox.checked = selectedCategoryNames.has(category);
		checkbox.addEventListener('change', () => {
			if (checkbox.checked) selectedCategoryNames.add(category);
			else selectedCategoryNames.delete(category);
			updateCategorySelectionControls();
		});
		const name = document.createElement('strong');
		name.textContent = category;
		const actions = document.createElement('span');
		actions.className = 'category-manager-actions';
		actions.append(createActionButton('✎', `${t('edit')} ${category}`, () => renameCategory(category)), createActionButton('×', `${t('delete')} ${category}`, () => removeCategory(category)));
		row.append(checkbox, name, actions);
		list.append(row);
	});
	updateCategorySelectionControls();
}

function renderItems() {
	const host = document.querySelector('#library-items');
	const query = document.querySelector('#library-search').value.trim().toLocaleLowerCase();
	const items = currentLibrary.items.filter((item) => {
		const inCategory = !selectedCategory || item.category === selectedCategory;
		const target = `${item.name} ${item.description} ${item.category} ${item.path}`.toLocaleLowerCase();
		return inCategory && target.includes(query);
	});
	visibleItemIds = items.map((item) => item.id);
	for (const id of selectedItemIds) {
		if (!currentLibrary.items.some((item) => item.id === id)) selectedItemIds.delete(id);
	}
	host.replaceChildren();
	items.forEach((item) => host.append(createItemRow(item)));
	document.querySelector('#empty-state').hidden = items.length > 0;
	document.querySelector('#empty-add-button').hidden = items.length > 0 || Boolean(query);
	document.querySelector('#total-count').textContent = String(items.length);
	updateItemSelectionControls();
}

function updateItemSelectionControls() {
	const toolbar = document.querySelector('#bulk-items-actions');
	const selectedCount = selectedItemIds.size;
	toolbar.hidden = !multiSelectMode;
	document.querySelector('#selected-items-label').textContent = `${selectedCount} ${t('selectedCount')}`;
	const selectAll = document.querySelector('#select-all-items');
	const visibleSelected = visibleItemIds.filter((id) => selectedItemIds.has(id)).length;
	selectAll.checked = visibleItemIds.length > 0 && visibleSelected === visibleItemIds.length;
	selectAll.indeterminate = visibleSelected > 0 && visibleSelected < visibleItemIds.length;
	document.querySelector('#bulk-delete-items').disabled = selectedCount === 0;
	const toggle = document.querySelector('#multi-select-toggle');
	toggle.setAttribute('aria-pressed', String(multiSelectMode));
	toggle.title = t(multiSelectMode ? 'multiSelectOff' : 'multiSelectOn');
	toggle.setAttribute('aria-label', toggle.title);
}

function updateCategorySelectionControls() {
	const checkboxes = [...document.querySelectorAll('.category-select-checkbox')];
	const selectAll = document.querySelector('#select-all-categories');
	const selected = checkboxes.filter((checkbox) => checkbox.checked).length;
	selectAll.checked = checkboxes.length > 0 && selected === checkboxes.length;
	selectAll.indeterminate = selected > 0 && selected < checkboxes.length;
	document.querySelector('#bulk-delete-categories').disabled = selected === 0;
}

function createActionButton(symbol, label, onClick) {
	const button = document.createElement('button');
	button.className = 'action-button';
	button.type = 'button';
	button.textContent = symbol;
	button.title = label;
	button.setAttribute('aria-label', label);
	button.addEventListener('click', onClick);
	return button;
}

function createItemRow(item) {
	const row = document.createElement('div');
	row.className = 'library-row';
	row.tabIndex = 0;
	row.addEventListener('contextmenu', (event) => showItemContextMenu(event, item));
	row.addEventListener('keydown', (event) => {
		if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
			const bounds = row.getBoundingClientRect();
			showItemContextMenu(null, item, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
		}
		if (event.key === 'Enter') runItem(item);
	});
	const identity = document.createElement('div');
	identity.className = 'item-identity';
	if (multiSelectMode) appendItemCheckbox(identity, item);
	const copy = document.createElement('div');
	copy.className = 'item-copy';
	const art = document.createElement('div');
	art.className = 'item-art';
	art.textContent = /^https?:\/\//i.test(item.path) ? '↗' : (item.name.trim()[0] || '•').toLocaleUpperCase();
	const name = document.createElement('strong');
	name.textContent = item.name;
	name.title = t('doubleClickToRun');
	name.addEventListener('dblclick', () => runItem(item));
	const description = document.createElement('span');
	description.textContent = item.description;
	copy.append(name, description);
	identity.append(art, copy);
	const category = document.createElement('span');
	category.className = 'item-category';
	category.textContent = item.category || t('all');
	row.append(identity, category);
	return row;
}

function appendItemCheckbox(container, item) {
	const checkbox = document.createElement('input');
	checkbox.type = 'checkbox';
	checkbox.className = 'item-select-checkbox';
	checkbox.checked = selectedItemIds.has(item.id);
	checkbox.setAttribute('aria-label', `${t('selectItem')} ${item.name}`);
	checkbox.addEventListener('change', () => {
		if (checkbox.checked) selectedItemIds.add(item.id);
		else selectedItemIds.delete(item.id);
		updateItemSelectionControls();
	});
	container.append(checkbox);
}

async function runItem(item) {
	const isWebURL = /^https?:\/\//i.test(item.path);
	const isAHKScript = !isWebURL && item.path.toLowerCase().endsWith('.ahk');
	if (isAHKScript && !currentSettings.ahkExePath) {
		ahkGuideDialog.showModal();
		return;
	}
	try {
		if (appApi?.RunItem) await appApi.RunItem(item.id);
		else if (isWebURL) window.open(item.path, '_blank', 'noopener');
		else if (isAHKScript && !currentSettings.ahkExePath) {
			ahkGuideDialog.showModal();
			return;
		} else showToast(currentSettings.language === 'en' ? 'Opening items is available in the desktop app.' : 'Mở mục khả dụng trong ứng dụng desktop.');
		await recordActivity(t('runAction'), item.name);
		await loadLibrary();
	} catch (error) {
		if (/autohotkey/i.test(error?.message || '') && isAHKScript) ahkGuideDialog.showModal();
		else showToast(error?.message || (currentSettings.language === 'en' ? 'Could not open item.' : 'Không thể mở mục.'), true);
	}
}

function openItemDialog(item = null) {
	itemError.textContent = '';
	itemForm.reset();
	document.querySelector('#item-id').value = item?.id || '';
	document.querySelector('#item-name').value = item?.name || '';
	document.querySelector('#item-description').value = item?.description || '';
	document.querySelector('#item-path').value = item?.path || '';
	document.querySelector('#item-dialog-title').textContent = item ? t('edit') : t('addItem');
	renderCategorySelect();
	if (item?.category || selectedCategory) document.querySelector('#item-category').value = item?.category || selectedCategory;
	itemDialog.showModal();
}

async function submitItem(event) {
	event.preventDefault();
	const item = {
		id: document.querySelector('#item-id').value,
		name: document.querySelector('#item-name').value,
		description: document.querySelector('#item-description').value,
		category: document.querySelector('#item-category').value,
		path: document.querySelector('#item-path').value,
	};
	try {
		if (appApi?.SaveItem) await appApi.SaveItem(item);
		else {
			if (item.id) currentLibrary.items = currentLibrary.items.map((entry) => entry.id === item.id ? { ...entry, ...item } : entry);
			else currentLibrary.items.push({ ...item, id: crypto.randomUUID(), status: 'Sẵn sàng' });
			saveFallbackLibrary();
		}
		if (!item.id && item.category) selectCategory(item.category);
		itemDialog.close();
		await loadLibrary();
		await recordActivity(item.id ? t('editAction') : t('addAction'), item.name);
		showToast(item.id ? (currentSettings.language === 'en' ? 'Item updated.' : 'Đã cập nhật mục.') : (currentSettings.language === 'en' ? 'Item added.' : 'Đã thêm mục.'));
	} catch (error) {
		itemError.textContent = error?.message || 'Không thể lưu mục.';
	}
}

function showItemContextMenu(event, item, x = event?.clientX, y = event?.clientY) {
	event?.preventDefault();
	contextMenuItem = item;
	const pauseButton = itemContextMenu.querySelector('[data-context-action="pause"]');
	const canPause = item.status === 'Đang chạy' || item.status === 'Tạm dừng';
	pauseButton.hidden = !canPause;
	pauseButton.textContent = item.status === 'Tạm dừng' ? t('resume') : t('pause');
	itemContextMenu.hidden = false;
	const bounds = itemContextMenu.getBoundingClientRect();
	itemContextMenu.style.left = `${Math.max(8, Math.min(x ?? 0, innerWidth - bounds.width - 8))}px`;
	itemContextMenu.style.top = `${Math.max(8, Math.min(y ?? 0, innerHeight - bounds.height - 8))}px`;
}

function closeItemContextMenu() {
	itemContextMenu.hidden = true;
	contextMenuItem = null;
}

async function handleItemContextAction(action) {
	const item = contextMenuItem;
	closeItemContextMenu();
	if (!item) return;
	if (action === 'open') await runItem(item);
	else if (action === 'edit') openItemDialog(item);
	else if (action === 'delete') await removeItem(item);
	else if (action === 'pause') {
		try {
			if (appApi?.ToggleAHKPause) await appApi.ToggleAHKPause(item.id);
			await loadLibrary();
		} catch (error) {
			showToast(error?.message || 'Không thể đổi trạng thái AHK.', true);
		}
	}
}

async function chooseItemPath(method) {
	try {
		const path = appApi?.[method] ? await appApi[method]() : window.prompt('Nhập đường dẫn file hoặc thư mục:');
		if (!path) return;
		document.querySelector('#item-path').value = path;
		const nameInput = document.querySelector('#item-name');
		if (!nameInput.value) nameInput.value = path.split(/[\\/]/).filter(Boolean).pop().replace(/\.[^.]+$/, '');
	} catch (error) {
		itemError.textContent = error?.message || 'Không thể chọn đường dẫn.';
	}
}

async function removeItem(item) {
	const confirmation = currentSettings.language === 'en' ? `Remove “${item.name}” from the list? The original file will not be deleted.` : `Xoá “${item.name}” khỏi danh sách? File gốc sẽ không bị xóa.`;
	if (!await confirmInApp(confirmation)) return;
	try {
		if (appApi?.DeleteItem) await appApi.DeleteItem(item.id);
		else {
			currentLibrary.items = currentLibrary.items.filter((entry) => entry.id !== item.id);
			saveFallbackLibrary();
		}
		await loadLibrary();
		await recordActivity(t('deleteAction'), item.name);
		showToast(currentSettings.language === 'en' ? 'Item removed from the list.' : 'Đã xóa mục khỏi danh sách.');
	} catch (error) {
		showToast(error?.message || 'Không thể xoá mục.', true);
	}
}

async function deleteSelectedItems() {
	const ids = [...selectedItemIds];
	if (!ids.length) return;
	if (!await confirmInApp(`${t('confirmDeleteItems')} (${ids.length})`)) return;
	const names = currentLibrary.items.filter((item) => selectedItemIds.has(item.id)).map((item) => item.name);
	try {
		if (appApi?.DeleteItems) await appApi.DeleteItems(ids);
		else {
			currentLibrary.items = currentLibrary.items.filter((item) => !selectedItemIds.has(item.id));
			saveFallbackLibrary();
		}
		selectedItemIds.clear();
		await loadLibrary();
		await recordActivity(t('deleteAction'), names.join(', '));
		showToast(currentSettings.language === 'en' ? `${ids.length} item(s) removed.` : `Đã xóa ${ids.length} mục.`);
	} catch (error) {
		showToast(error?.message || 'Không thể xóa các mục đã chọn.', true);
	}
}

async function deleteSelectedCategories() {
	const names = [...selectedCategoryNames];
	if (!names.length) return;
	if (!await confirmInApp(`${t('confirmDeleteCategories')} (${names.length})`)) return;
	try {
		if (appApi?.DeleteCategories) await appApi.DeleteCategories(names);
		else {
			const deleting = new Set(names);
			currentLibrary.categories = currentLibrary.categories.filter((category) => !deleting.has(category));
			currentLibrary.items = currentLibrary.items.map((item) => deleting.has(item.category) ? { ...item, category: '' } : item);
			saveFallbackLibrary();
		}
		if (selectedCategoryNames.has(selectedCategory)) selectedCategory = '';
		selectedCategoryNames.clear();
		categoryError.textContent = '';
		await loadLibrary();
		await recordActivity(t('deleteAction'), names.join(', '));
		showToast(currentSettings.language === 'en' ? `${names.length} categor(y/ies) removed. Items were kept in All.` : `Đã xóa ${names.length} danh mục. Các mục vẫn được giữ trong Tất cả.`);
	} catch (error) {
		categoryError.textContent = error?.message || 'Không thể xóa các danh mục đã chọn.';
	}
}

async function addCategory(event) {
	event.preventDefault();
	const name = document.querySelector('#new-category-name').value.trim();
	try {
		if (appApi?.AddCategory) await appApi.AddCategory(name);
		else {
			if (isAllCategoryName(name)) throw new Error(currentSettings.language === 'en' ? 'All is a protected system category.' : 'Tất cả là danh mục hệ thống.');
			if (currentLibrary.categories.some((category) => category.toLocaleLowerCase() === name.toLocaleLowerCase())) throw new Error('Danh mục đã tồn tại.');
			currentLibrary.categories.push(name);
			saveFallbackLibrary();
		}
		categoryForm.reset();
		categoryError.textContent = '';
		await loadLibrary();
		await recordActivity(t('addAction'), name);
	} catch (error) {
		categoryError.textContent = error?.message || 'Không thể thêm danh mục.';
	}
}

async function renameCategory(oldName) {
	const newName = window.prompt('Tên danh mục mới:', oldName)?.trim();
	if (!newName || newName === oldName) return;
	try {
		if (appApi?.RenameCategory) await appApi.RenameCategory(oldName, newName);
		else {
			if (isAllCategoryName(newName)) throw new Error(currentSettings.language === 'en' ? 'All is a protected system category.' : 'Tất cả là danh mục hệ thống.');
			if (currentLibrary.categories.some((category) => category.toLocaleLowerCase() === newName.toLocaleLowerCase())) throw new Error('Danh mục đã tồn tại.');
			currentLibrary.categories = currentLibrary.categories.map((category) => category === oldName ? newName : category);
			currentLibrary.items = currentLibrary.items.map((item) => item.category === oldName ? { ...item, category: newName } : item);
			saveFallbackLibrary();
		}
		if (selectedCategory === oldName) selectedCategory = newName;
		await loadLibrary();
		await recordActivity(currentSettings.language === 'en' ? 'Renamed category' : 'Đổi tên danh mục', `${oldName} → ${newName}`);
		showToast(currentSettings.language === 'en' ? 'Category renamed.' : 'Đã đổi tên danh mục.');
	} catch (error) {
		showToast(error?.message || 'Không thể đổi tên danh mục.', true);
	}
}

function isAllCategoryName(name) {
	const normalized = name.trim().toLocaleLowerCase();
	return normalized === 'all' || normalized === 'tất cả';
}

function confirmInApp(message, acceptLabel = t('delete')) {
	return new Promise((resolve) => {
		let settled = false;
		const acceptButton = document.querySelector('#confirm-accept');
		acceptButton.textContent = acceptLabel;
		const finish = (accepted) => {
			if (settled) return;
			settled = true;
			confirmDialog.oncancel = null;
			confirmDialog.onclick = null;
			document.querySelector('#confirm-cancel').onclick = null;
			acceptButton.onclick = null;
			confirmDialog.close();
			resolve(accepted);
		};
		document.querySelector('#confirm-message').textContent = message;
		confirmDialog.oncancel = (event) => {
			event.preventDefault();
			finish(false);
		};
		confirmDialog.onclick = (event) => {
			if (event.target === confirmDialog) finish(false);
		};
		document.querySelector('#confirm-cancel').onclick = () => finish(false);
		acceptButton.onclick = () => finish(true);
		confirmDialog.showModal();
	});
}

async function removeCategory(category) {
	const message = currentSettings.language === 'en' ? `Delete category “${category}”? Items will remain in All.` : `Xóa danh mục “${category}”? Các mục sẽ vẫn được giữ trong Tất cả.`;
	if (!await confirmInApp(message)) return;
	try {
		if (appApi?.DeleteCategory) await appApi.DeleteCategory(category);
		else {
			currentLibrary.categories = currentLibrary.categories.filter((entry) => entry !== category);
			currentLibrary.items = currentLibrary.items.map((item) => item.category === category ? { ...item, category: '' } : item);
			saveFallbackLibrary();
		}
		if (selectedCategory === category) selectedCategory = '';
		selectedCategoryNames.delete(category);
		categoryError.textContent = '';
		await loadLibrary();
		await recordActivity(t('deleteAction'), category);
	} catch (error) {
		categoryError.textContent = error?.message || 'Không thể xoá danh mục.';
	}
}

function showToast(message, isError = false) {
	const toast = document.querySelector('#app-toast');
	toast.textContent = message;
	toast.dataset.state = isError ? 'error' : 'success';
	toast.classList.add('visible');
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => toast.classList.remove('visible'), 3500);
}

async function recordActivity(action, item) {
	try {
		if (appApi?.RecordHistory) {
			await appApi.RecordHistory(action, item);
			return;
		}
		const entries = JSON.parse(localStorage.getItem('2t-launcher-history') || '[]');
		entries.push({ timestamp: new Date().toISOString(), user: 'Local user', action, item });
		localStorage.setItem('2t-launcher-history', JSON.stringify(entries.slice(-1000)));
	} catch (error) {
		showToast(error?.message || 'Không thể ghi lịch sử.', true);
	}
}

async function loadHistory() {
	const timeFrame = document.querySelector('#history-range').value;
	let entries = [];
	try {
		if (appApi?.GetHistory) entries = await appApi.GetHistory(timeFrame);
		else {
			const cutoff = timeFrame === '24h' ? Date.now() - 86400000 : timeFrame === '7d' ? Date.now() - 604800000 : timeFrame === '30d' ? Date.now() - 2592000000 : 0;
			entries = JSON.parse(localStorage.getItem('2t-launcher-history') || '[]').filter((entry) => !cutoff || new Date(entry.timestamp).getTime() >= cutoff);
		}
	} catch (error) {
		showToast(error?.message || 'Không thể tải lịch sử.', true);
	}
	renderHistory(entries);
}

function renderHistory(entries) {
	const list = document.querySelector('#history-list');
	list.replaceChildren();
	if (!entries.length) {
		const empty = document.createElement('div');
		empty.className = 'history-empty';
		empty.textContent = t('noHistory');
		list.append(empty);
		return;
	}
	entries.forEach((entry) => {
		const row = document.createElement('div');
		row.className = 'history-entry';
		const date = document.createElement('time');
		date.dateTime = entry.timestamp;
		date.textContent = new Date(entry.timestamp).toLocaleString(currentSettings.language === 'en' ? 'en-US' : 'vi-VN');
		const action = document.createElement('strong');
		action.textContent = entry.action;
		const detail = document.createElement('span');
		detail.textContent = `${entry.item} · ${entry.user}`;
		row.append(date, action, detail);
		list.append(row);
	});
}

function setMetric(id, value) {
	const element = document.querySelector(id);
	const numericValue = Number(value);
	if (!Number.isFinite(numericValue) || numericValue < 0) {
		element.querySelector('strong').textContent = '--%';
		element.removeAttribute('data-level');
		return;
	}
	const rounded = Math.round(numericValue);
	element.querySelector('strong').textContent = `${rounded}%`;
	element.dataset.level = rounded >= 90 ? 'critical' : rounded >= 75 ? 'warning' : 'normal';
}

async function refreshSystemMetrics() {
	if (!appApi?.GetSystemMetrics) return;
	try {
		const metrics = await appApi.GetSystemMetrics();
		setMetric('#cpu-metric', metrics.cpuPercent);
		setMetric('#memory-metric', metrics.memoryPercent);
		setMetric('#gpu-metric', metrics.gpuPercent);
	} catch {
		setMetric('#cpu-metric', -1);
		setMetric('#memory-metric', -1);
		setMetric('#gpu-metric', -1);
	}
}

async function refreshAHKStatus() {
	if (!appApi?.GetAHKStatus) {
		const ready = Boolean(currentSettings.ahkExePath);
		document.querySelector('#ahk-footer-status').dataset.state = ready ? 'idle' : 'not-ready';
		document.querySelector('#ahk-status-label').textContent = ready ? t('ahkIdle') : t('ahkNotReady');
		return;
	}
	try {
		const status = await appApi.GetAHKStatus();
		const footerStatus = document.querySelector('#ahk-footer-status');
		footerStatus.dataset.state = status.state;
		const label = status.state === 'not-ready' ? t('ahkNotReady') : status.state === 'error' ? t('ahkError') : status.state === 'paused' ? t('ahkPaused') : status.state === 'running' ? t('ahkRunning') : t('ahkIdle');
		document.querySelector('#ahk-status-label').textContent = label;
		document.querySelector('#ahk-status-detail').textContent = status.detail ? `(${status.detail})` : '';
	} catch {
		document.querySelector('#ahk-footer-status').dataset.state = 'error';
		document.querySelector('#ahk-status-label').textContent = t('ahkError');
	}
}

async function loadAppInfo() {
	try {
		const info = appApi?.GetAppInfo ? await appApi.GetAppInfo() : { version: '1.2.2', author: 'Tam Truong' };
		appVersion = info.version;
	} catch {
		appVersion = '1.2.2';
	}
	document.querySelector('#app-version').textContent = `v${appVersion}`;
}

// The second line under the app name shows whether this is the latest version.
function renderUpdateButton() {
	if (!checkUpdatesButton) return;
	if (appInfoButton) {
		appInfoButton.title = t('viewWhatsNew');
		appInfoButton.setAttribute('aria-label', `2T Launcher PRO v${appVersion} - Tam Truong. ${t('viewWhatsNew')}`);
	}
	checkUpdatesButton.dataset.state = updateState;
	checkUpdatesButton.disabled = updateState === 'checking';
	const labels = {
		checking: t('checkingUpdates'),
		latest: `✓ ${t('onLatestVersion')}`,
		available: `${t('newVersionAvailable')} ${latestUpdate?.latestVersion || ''} — ${t('updateAction')}`,
		error: t('checkFailedRetry'),
	};
	checkUpdatesButton.textContent = labels[updateState] || labels.checking;
}

async function checkForUpdates(automatic = false) {
	if (!automatic && latestUpdate?.updateAvailable) {
		openWhatsNew(latestUpdate, true);
		return;
	}
	updateState = 'checking';
	renderUpdateButton();
	try {
		if (!appApi?.CheckForUpdates) throw new Error(currentSettings.language === 'en' ? 'Available in the desktop app.' : 'Chỉ khả dụng trong ứng dụng desktop.');
		latestUpdate = await appApi.CheckForUpdates();
		updateState = latestUpdate.updateAvailable ? 'available' : 'latest';
		if (!automatic && latestUpdate.updateAvailable) openWhatsNew(latestUpdate, true);
	} catch (error) {
		updateState = 'error';
		if (!automatic) showToast(`${t('updateFailed')}: ${error?.message || ''}`, true);
	} finally {
		renderUpdateButton();
	}
}

// Release notes list the English changes first, then a "### Tiếng Việt" section. Return the
// part for the app language; notes without that section are shown as they are.
function localizeReleaseNotes(text, language) {
	const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');
	const split = lines.findIndex((line) => /^#{1,6}\s+Tiếng Việt\s*$/i.test(line.trim()));
	if (split < 0) return lines.join('\n');
	const part = language === 'en' ? lines.slice(0, split) : lines.slice(split + 1);
	return part.filter((line) => !/^#{1,6}\s+English\s*$/i.test(line.trim())).join('\n');
}

function renderReleaseNotes(text) {
	const body = document.querySelector('#whats-new-body');
	body.replaceChildren();
	const lines = localizeReleaseNotes(text, currentSettings.language).split('\n');
	let list = null;
	const plain = (value) => value.replace(/\*\*(.+?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
	for (const line of lines) {
		const trimmed = line.trim();
		if (!trimmed) {
			list = null;
			continue;
		}
		const heading = trimmed.match(/^#{1,6}\s+(.*)$/);
		const bullet = trimmed.match(/^[-*]\s+(.*)$/);
		if (heading) {
			list = null;
			const element = document.createElement('h3');
			element.textContent = plain(heading[1]);
			body.append(element);
		} else if (bullet) {
			if (!list) {
				list = document.createElement('ul');
				body.append(list);
			}
			const item = document.createElement('li');
			item.textContent = plain(bullet[1]);
			list.append(item);
		} else {
			list = null;
			const paragraph = document.createElement('p');
			paragraph.textContent = plain(trimmed);
			body.append(paragraph);
		}
	}
	if (!body.childElementCount) {
		const paragraph = document.createElement('p');
		paragraph.textContent = t('noReleaseNotes');
		body.append(paragraph);
	}
}

function formatReleaseDate(value) {
	const date = value ? new Date(value) : null;
	if (!date || Number.isNaN(date.getTime())) return '';
	return date.toLocaleDateString(currentSettings.language === 'en' ? 'en-US' : 'vi-VN', { year: 'numeric', month: 'long', day: 'numeric' });
}

function openWhatsNew(release, offerUpdate) {
	offerUpdate = Boolean(offerUpdate && release.updateAvailable);
	whatsNewState = { release, offerUpdate };
	const version = release.latestVersion || release.version || `v${appVersion}`;
	document.querySelector('#whats-new-title').textContent = `${t('whatsNewIn')} ${version}`;
	document.querySelector('#whats-new-date').textContent = formatReleaseDate(release.publishedAt);
	renderReleaseNotes(release.releaseNotes ?? release.notes);
	document.querySelector('#update-progress').textContent = offerUpdate ? `${t('currentVersionLabel')} v${appVersion} → ${version}` : '';
	document.querySelector('#update-progress').dataset.state = '';
	installUpdateButton.hidden = !offerUpdate;
	installUpdateButton.disabled = false;
	const dismiss = document.querySelector('#whats-new-dismiss');
	dismiss.disabled = false;
	dismiss.textContent = offerUpdate ? t('later') : t('close');
	if (!whatsNewDialog.open) whatsNewDialog.showModal();
}

async function installUpdate() {
	const progress = document.querySelector('#update-progress');
	const dismiss = document.querySelector('#whats-new-dismiss');
	installUpdateButton.disabled = true;
	dismiss.disabled = true;
	progress.dataset.state = '';
	progress.textContent = `${t('downloading')}…`;
	try {
		if (!appApi?.InstallUpdate) throw new Error(currentSettings.language === 'en' ? 'Available in the desktop app.' : 'Chỉ khả dụng trong ứng dụng desktop.');
		await appApi.InstallUpdate();
		progress.textContent = t('restartingForUpdate');
	} catch (error) {
		progress.dataset.state = 'error';
		progress.textContent = `${t('updateInstallFailed')}: ${error?.message || ''}`;
		installUpdateButton.disabled = false;
		dismiss.disabled = false;
	}
}

async function showWhatsNewAfterUpdate() {
	if (!appApi?.MarkVersionSeen) return;
	const lastSeen = currentSettings.lastSeenVersion || '';
	try {
		await appApi.MarkVersionSeen();
	} catch {
		return;
	}
	if (!lastSeen || lastSeen === appVersion) return;
	await showCurrentReleaseNotes();
}

// Shows the release notes of the running version (from the app name in the sidebar,
// and once after an update).
async function showCurrentReleaseNotes() {
	let release = { version: `v${appVersion}`, notes: `${t('updatedTo')} v${appVersion}.` };
	try {
		if (appApi.GetReleaseNotes) release = await appApi.GetReleaseNotes();
	} catch {
		// Offline: keep the short message.
	}
	openWhatsNew(release, false);
}

let persistQueue = Promise.resolve();

// Header toggles (language, light/dark, category sorting) apply immediately and are saved
// in order, without reading the unsaved Settings form.
function persistSettings(changes) {
	currentSettings = { ...currentSettings, ...changes };
	applyTheme();
	applyLanguage();
	renderLibrary();
	const snapshot = { ...currentSettings };
	persistQueue = persistQueue.then(async () => {
		try {
			if (appApi?.SaveSettings) await appApi.SaveSettings(snapshot);
			else localStorage.setItem('2t-launcher-settings', JSON.stringify(snapshot));
		} catch (error) {
			showToast(error?.message || 'Không thể lưu cài đặt.', true);
		}
	});
	return persistQueue;
}

async function saveSettings() {
	const nextSettings = collectSettings();
	try {
		if (appApi?.SaveSettings) {
			await appApi.SaveSettings(nextSettings);
		} else {
			localStorage.setItem('2t-launcher-settings', JSON.stringify(nextSettings));
		}
		currentSettings = nextSettings;
		applySettingsToForm();
		applyTheme();
		applyCategoryDisplay();
		applyLanguage();
		renderLibrary();
		showMessage(t('settingsSaved'));
	} catch (error) {
		showMessage(error?.message || 'Không thể lưu cài đặt.', true);
	}
}

async function browseForFolder() {
	try {
		if (appApi?.PickScriptFolder) {
			const selectedFolder = await appApi.PickScriptFolder();
			if (selectedFolder) folderInput.value = selectedFolder;
		} else {
			const selectedFolder = window.prompt('Nhập đường dẫn thư mục script:', folderInput.value);
			if (selectedFolder !== null) folderInput.value = selectedFolder;
		}
	} catch (error) {
		showMessage(error?.message || 'Không thể mở hộp thoại chọn thư mục.', true);
	}
}

async function browseForAHK() {
	try {
		if (appApi?.PickAHKExecutable) {
			const path = await appApi.PickAHKExecutable();
			if (path) ahkExeInput.value = path;
		} else {
			const path = window.prompt('Nhập đường dẫn tới AutoHotkey executable:', ahkExeInput.value);
			if (path !== null) ahkExeInput.value = path;
		}
	} catch (error) {
		showMessage(error?.message || 'Không thể chọn AutoHotkey executable.', true);
	}
}

async function resetSettings() {
	if (!await confirmInApp(t('confirmResetSettings'), t('restoreDefaults'))) return;
	const saved = currentSettings;
	currentSettings = { ...defaults, mode: saved.mode, language: saved.language, categorySortingEnabled: saved.categorySortingEnabled, lastSeenVersion: saved.lastSeenVersion };
	applySettingsToForm();
	currentSettings = saved;
	showMessage(t('applyOnSave'));
}

document.querySelector('#settings-button').addEventListener('click', (event) => {
	if (settingsDialog.open) settingsDialog.close();
	else {
		applySettingsToForm();
		showMessage('');
		settingsDialog.showModal();
	}
	const button = event.currentTarget;
	button.setAttribute('aria-pressed', String(settingsDialog.open));
	button.classList.toggle('active', settingsDialog.open);
});
document.querySelector('#settings-close').addEventListener('click', () => settingsDialog.close());
settingsDialog.addEventListener('close', () => {
	applySettingsToForm();
	const button = document.querySelector('#settings-button');
	button.setAttribute('aria-pressed', 'false');
	button.classList.remove('active');
});
settingsDialog.addEventListener('cancel', (event) => {
	event.preventDefault();
	settingsDialog.close();
});
settingsDialog.addEventListener('click', (event) => {
	if (event.target === settingsDialog) settingsDialog.close();
});
document.querySelector('#save-settings-button').addEventListener('click', saveSettings);
document.querySelector('#browse-folder-button').addEventListener('click', browseForFolder);
document.querySelector('#browse-ahk-button').addEventListener('click', browseForAHK);
document.querySelector('#reset-settings-button').addEventListener('click', resetSettings);
checkUpdatesButton.addEventListener('click', () => checkForUpdates(false));
appInfoButton.addEventListener('click', () => showCurrentReleaseNotes());
installUpdateButton.addEventListener('click', installUpdate);
window.runtime?.EventsOn?.('update:progress', (event) => {
	if (event?.stage === 'downloading') document.querySelector('#update-progress').textContent = `${t('downloading')}… ${event.percent}%`;
	else if (event?.stage === 'restarting') document.querySelector('#update-progress').textContent = t('restartingForUpdate');
});
document.querySelector('#history-button').addEventListener('click', async () => {
	historyDialog.showModal();
	await loadHistory();
});
document.querySelector('#history-range').addEventListener('change', loadHistory);
document.querySelector('#add-item-button').addEventListener('click', () => openItemDialog());
document.querySelector('#empty-add-button').addEventListener('click', () => openItemDialog());
document.querySelector('#manage-categories-button').addEventListener('click', () => {
	categoryError.textContent = '';
	categoryDialog.showModal();
});
itemContextMenu.querySelectorAll('[data-context-action]').forEach((button) => {
	button.addEventListener('click', () => handleItemContextAction(button.dataset.contextAction));
});
document.addEventListener('pointerdown', (event) => {
	if (!itemContextMenu.hidden && !itemContextMenu.contains(event.target)) closeItemContextMenu();
});
document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') closeItemContextMenu();
});
document.querySelector('#multi-select-toggle').addEventListener('click', () => {
	multiSelectMode = !multiSelectMode;
	if (!multiSelectMode) selectedItemIds.clear();
	renderItems();
});
document.querySelector('#select-all-items').addEventListener('change', (event) => {
	for (const id of visibleItemIds) {
		if (event.currentTarget.checked) selectedItemIds.add(id);
		else selectedItemIds.delete(id);
	}
	renderItems();
});
document.querySelector('#bulk-delete-items').addEventListener('click', deleteSelectedItems);
document.querySelector('#select-all-categories').addEventListener('change', (event) => {
	selectedCategoryNames.clear();
	if (event.currentTarget.checked) currentLibrary.categories.forEach((category) => selectedCategoryNames.add(category));
	renderCategoryManager();
});
document.querySelector('#bulk-delete-categories').addEventListener('click', deleteSelectedCategories);
document.querySelector('#download-ahk-button').addEventListener('click', () => {
	if (window.runtime?.BrowserOpenURL) window.runtime.BrowserOpenURL('https://www.autohotkey.com/');
	else window.open('https://www.autohotkey.com/', '_blank', 'noopener');
});
document.querySelector('#pick-item-file').addEventListener('click', () => chooseItemPath('PickItemFile'));
document.querySelector('#pick-item-folder').addEventListener('click', () => chooseItemPath('PickItemFolder'));
document.querySelector('#library-search').addEventListener('input', renderItems);
categoryDropdown.addEventListener('change', () => selectCategory(categoryDropdown.value));
languageToggle.addEventListener('click', () => {
	void persistSettings({ language: currentSettings.language === 'en' ? 'vi' : 'en' });
});
document.querySelector('#category-sort-toggle').addEventListener('click', async (event) => {
	const enabled = event.currentTarget.getAttribute('aria-pressed') !== 'true';
	event.currentTarget.setAttribute('aria-pressed', String(enabled));
	event.currentTarget.classList.toggle('enabled', enabled);
	await persistSettings({ categorySortingEnabled: enabled });
	applyCategoryDisplay();
});
document.addEventListener('keydown', (event) => {
	if (event.ctrlKey && event.key.toLowerCase() === 'k') {
		event.preventDefault();
		document.querySelector('#library-search').focus();
	}
});
itemForm.addEventListener('submit', submitItem);
categoryForm.addEventListener('submit', addCategory);
document.querySelectorAll('[data-close-dialog]').forEach((button) => {
	button.addEventListener('click', () => button.closest('dialog').close());
});
darkModeInput.addEventListener('change', () => {
	void persistSettings({ mode: darkModeInput.checked ? 'dark' : 'light' });
});

const settingsReady = loadSettings();
void loadLibrary();
void Promise.all([settingsReady, loadAppInfo()]).then(async () => {
	await showWhatsNewAfterUpdate();
	await checkForUpdates(true);
});
void refreshSystemMetrics();
void refreshAHKStatus();
window.setInterval(refreshSystemMetrics, 5000);
window.setInterval(refreshAHKStatus, 1500);
window.runtime?.EventsOn?.('library:changed', () => {
	void loadLibrary();
	void refreshAHKStatus();
});
