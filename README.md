# Tabby Tamer 🐾

**Tabby Tamer** is a lightweight Firefox extension for keeping your browsing tidy.  
Quickly merge tabs from other windows into your current one, and pin or unpin tabs instantly - all with simple hotkeys.

---

## ✨ Features

- **Merge Tabs** - Default: `Alt + W` (re-bindable)
  - Pulls all non-excluded tabs from other windows into the current one.
- **Pin/Unpin Tabs** - Default: `Alt + Q` (re-bindable)
  - Toggle pin status instantly.
- **Smart Exclusions** - Skip tabs by domain or title keywords.
- **Pinned Tab Safety** - Pinned tabs are never moved during merging.
- **Lightweight & Private** - No tracking or analytics.

---

## 📸 Example Use

1. Several Firefox windows open with many tabs.  
2. Press `Alt + W`.  
3. All non-excluded tabs move into your current window.  
4. Press `Alt + Q` to quickly pin or unpin any tab.  

---

## 🔧 Settings

- Add **domain** or **title exclusions**.  
- Change default hotkeys via **`about:addons → Manage Extension Shortcuts`**.

---

## 📦 Installation

### Firefox Add-ons Store  
[Get Tabby Tamer!](https://addons.mozilla.org/en-US/firefox/addon/tabby-tamer/)

### Manual / Temporary Add-on
1. Clone or download the repo.  
2. Open `about:debugging#/runtime/this-firefox`.  
3. Click **Load Temporary Add-on** and select a file inside the folder (e.g., `manifest.json`).

---

## 🛠 Development

- Core logic: [`background.js`](background.js)  
- Hotkeys: [`manifest.json`](manifest.json) `"commands"`

### Permissions
- `tabs` - Move and query tabs  
- `storage` - Save exclusion lists  
- `activeTab` - Modify active window tabs  

---

## 📜 License

MIT - see [LICENSE](LICENSE)
