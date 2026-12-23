// Chrome ignores window.close() in a tab that has navigated, so the page asks this worker to close it.
chrome.runtime.onMessage.addListener((message, sender) => {
  if (message === "close-tab") chrome.tabs.remove(sender.tab.id);
});
