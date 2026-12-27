const STORAGE_KEY = "blockedSites";

async function syncBlockingRules() {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  const sites = Array.isArray(data[STORAGE_KEY]) ? data[STORAGE_KEY] : [];

  const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
  const removeRuleIds = existingRules.map((rule) => rule.id);

  const addRules = sites
    .filter((site) => site && site.blocked && typeof site.domain === "string")
    .map((site, index) => ({
      id: index + 1,
      priority: 1,
      action: {
        type: "redirect",
        redirect: {
          extensionPath: `/blocked.html?site=${encodeURIComponent(site.domain)}`
        }
      },
      condition: {
        urlFilter: `||${site.domain}`,
        resourceTypes: ["main_frame"]
      }
    }));

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds,
    addRules
  });
}

chrome.runtime.onInstalled.addListener(() => {
  syncBlockingRules();
});

chrome.runtime.onStartup.addListener(() => {
  syncBlockingRules();
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "local" && changes[STORAGE_KEY]) {
    syncBlockingRules();
  }
});
