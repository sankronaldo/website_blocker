# Simple Website Blocker

A lightweight, zero-dependency **Manifest V3** browser extension that lets you paste any website URL, toggle blocking on or off with one click, and delete entries anytime. Works on **Chrome**, **Brave**, **Edge**, **Arc**, **Opera**, and other Chromium-based browsers.

---

## Preview

### Extension Popup
Paste a URL, see your list of sites, toggle blocking **ON** (red) or **OFF** (gray), or remove entries with the `×` button.

![Simple Website Blocker Popup UI](assets/popup-ui.jpg)

### Blocked Page
When you visit a site that is toggled ON, you are redirected to a clean message explaining that you blocked it.

![Simple Website Blocker Blocked Page](assets/blocked-page.jpg)

---

## Features

- **Paste any URL or domain** — Supports full URLs (e.g., `https://www.youtube.com/watch?v=...`) and bare domains (e.g., `youtube.com`). Leading `www.` is stripped automatically so both `example.com` and `www.example.com` (plus subdomains) are blocked.
- **Instant On/Off Toggle** — Turn blocking on or off for any entry without deleting it.
- **Delete Entries** — Remove any website from your list with one click.
- **Zero Dependencies** — Pure HTML, CSS, and vanilla JavaScript. Nothing to build or install.
- **Private & Local** — All data is stored locally in your browser using `chrome.storage.local` and enforced natively via `declarativeNetRequest`.

---

## How to Install & Enable

1. **Download or clone this repository**
   ```bash
   git clone https://github.com/sankronaldo/website_blocker.git
   ```
2. **Open your browser's Extensions page**
   - **Chrome:** `chrome://extensions`
   - **Brave:** `brave://extensions`
   - **Edge:** `edge://extensions`
3. **Enable Developer Mode**
   - Toggle **Developer mode** ON (top-right corner).
4. **Load the extension**
   - Click **Load unpacked**.
   - Select the `website_blocker` folder you cloned or downloaded.
5. **Pin it to your toolbar (optional)**
   - Click the puzzle-piece **Extensions** icon in your toolbar and pin **Simple Website Blocker** for quick access.

---

## How to Use

1. Click the **Simple Website Blocker** icon in your browser toolbar.
2. Paste a website URL or domain into the input box (for example, `youtube.com`).
3. Click **Add** (or press **Enter**). The site is added with its toggle set to **ON (Blocked)**.
4. Try visiting that site — you will see the **This site is not reachable** page reminding you that you blocked it.
5. To visit the site again, open the popup and switch the toggle **OFF (Allowed)**, or click **×** to delete the entry.

---

## Project Structure

```text
website_blocker/
├── manifest.json      # Extension manifest (Manifest V3)
├── popup.html         # Popup UI markup
├── popup.css          # Popup styling
├── popup.js           # Add, normalize, toggle, delete, and storage logic
├── background.js      # Service worker syncing declarativeNetRequest rules
├── blocked.html       # Custom blocked page markup
├── blocked.css        # Custom blocked page styling
├── blocked.js         # Displays the blocked domain name
├── icons/             # Toolbar and extension icons (16, 48, 128 px)
└── assets/            # Preview images for this README
```

---

## Author

- GitHub: [@sankronaldo](https://github.com/sankronaldo)
