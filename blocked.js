const params = new URLSearchParams(window.location.search);
const site = params.get("site");
const siteEl = document.getElementById("blocked-site");

if (site && siteEl) {
  siteEl.textContent = site;
}
