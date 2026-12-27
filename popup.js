const STORAGE_KEY = "blockedSites";

const addForm = document.getElementById("add-form");
const urlInput = document.getElementById("url-input");
const errorMsg = document.getElementById("error-msg");
const siteList = document.getElementById("site-list");
const emptyState = document.getElementById("empty-state");
const statusSummary = document.getElementById("status-summary");

let sites = [];

function normalizeDomain(rawInput) {
  let value = rawInput.trim();
  if (!value) return null;

  // Ensure URL constructor can parse bare domains like "youtube.com"
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(value)) {
    value = "https://" + value;
  }

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return null;
  }

  let hostname = parsed.hostname.toLowerCase();
  // Strip leading "www." so blocking works for both www and bare domain
  hostname = hostname.replace(/^www\./, "");

  // Basic domain validation
  if (!hostname || !hostname.includes(".") || /\s/.test(hostname)) {
    return null;
  }

  return hostname;
}

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.hidden = false;
}

function clearError() {
  errorMsg.textContent = "";
  errorMsg.hidden = true;
}

function saveSites() {
  return chrome.storage.local.set({ [STORAGE_KEY]: sites });
}

function render() {
  siteList.innerHTML = "";

  const blockedCount = sites.filter((s) => s.blocked).length;
  statusSummary.textContent = `${blockedCount} blocked`;

  if (sites.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  for (const site of sites) {
    const li = document.createElement("li");
    li.className = "site-item" + (site.blocked ? " is-blocked" : "");

    const info = document.createElement("div");
    info.className = "site-info";

    const domainEl = document.createElement("span");
    domainEl.className = "site-domain";
    domainEl.textContent = site.domain;
    domainEl.title = site.domain;

    const statusEl = document.createElement("span");
    statusEl.className = "site-status";
    statusEl.textContent = site.blocked ? "Blocked" : "Allowed";

    info.appendChild(domainEl);
    info.appendChild(statusEl);

    const actions = document.createElement("div");
    actions.className = "site-actions";

    const label = document.createElement("label");
    label.className = "switch";
    label.title = site.blocked ? "Click to allow this site" : "Click to block this site";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(site.blocked);
    checkbox.addEventListener("change", async () => {
      site.blocked = checkbox.checked;
      await saveSites();
      render();
    });

    const slider = document.createElement("span");
    slider.className = "slider";

    label.appendChild(checkbox);
    label.appendChild(slider);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.title = "Delete entry";
    deleteBtn.setAttribute("aria-label", `Delete ${site.domain}`);
    deleteBtn.textContent = "×";
    deleteBtn.addEventListener("click", async () => {
      sites = sites.filter((s) => s.domain !== site.domain);
      await saveSites();
      render();
    });

    actions.appendChild(label);
    actions.appendChild(deleteBtn);

    li.appendChild(info);
    li.appendChild(actions);
    siteList.appendChild(li);
  }
}

addForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearError();

  const domain = normalizeDomain(urlInput.value);
  if (!domain) {
    showError("Please enter a valid website URL (e.g. youtube.com).");
    return;
  }

  if (sites.some((s) => s.domain === domain)) {
    showError(`${domain} is already in your list.`);
    return;
  }

  sites.unshift({ domain, blocked: true });
  await saveSites();
  urlInput.value = "";
  render();
});

async function init() {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  sites = Array.isArray(data[STORAGE_KEY]) ? data[STORAGE_KEY] : [];
  render();
}

init();
