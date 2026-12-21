const CLOUD_BUILD_LINK_TEXT = "View more details on Google Cloud Build";
// Remembers opened builds so the Back button returns to GitHub instead of bouncing to Cloud Build again.
const OPENED_BUILDS_KEY = "gcp-extension-opened-builds";

function findCloudBuildLink() {
  return [...document.querySelectorAll("a[href^='https://console.cloud.google.com/cloud-build/']")].find(
    (link) => link.textContent.trim() === CLOUD_BUILD_LINK_TEXT,
  );
}

function openCloudBuild() {
  if (!/^\/WatrHub\/[^/]+\/(pull\/\d+\/checks|runs\/\d+)$/.test(location.pathname)) return;

  const link = findCloudBuildLink();
  if (!link) return;

  const openedBuilds = JSON.parse(sessionStorage.getItem(OPENED_BUILDS_KEY) ?? "[]");
  if (openedBuilds.includes(link.href)) return;
  sessionStorage.setItem(OPENED_BUILDS_KEY, JSON.stringify([...openedBuilds, link.href]));

  // Chrome blocks a scripted click on a new-tab link, so open the build in this tab.
  location.assign(link.href);
}

// GitHub swaps pages without a full page load, so watch every change.
new MutationObserver(openCloudBuild).observe(document.documentElement, {
  childList: true,
  subtree: true,
});
openCloudBuild();
