// The OAuth client ID that gcloud CLI uses; other sites keep the normal account chooser.
const GCLOUD_CLIENT_ID = "32555940559.apps.googleusercontent.com";
const WORK_ACCOUNT_DOMAIN = "@citylitics.com";

function findWorkAccount() {
  if (new URLSearchParams(location.search).get("client_id") !== GCLOUD_CLIENT_ID) return;
  return [...document.querySelectorAll("[data-identifier]")].find((account) =>
    account.dataset.identifier.toLowerCase().endsWith(WORK_ACCOUNT_DOMAIN),
  );
}

function findContinueButton() {
  return [...document.querySelectorAll("button")].find(
    (button) => button.textContent.trim() === "Continue" && !button.disabled,
  );
}

const findTargetByPath = {
  "/v3/signin/accountchooser": findWorkAccount,
  "/v3/signin/challenge/pk/presend": findContinueButton,
};

// One click per step: a cancelled passkey dialog leaves the button on the page.
let clickedPath = null;

function clickTarget() {
  if (clickedPath !== location.pathname) clickedPath = null;
  const findTarget = findTargetByPath[location.pathname];
  if (!findTarget || clickedPath === location.pathname) return;

  const target = findTarget();
  if (!target) return;

  clickedPath = location.pathname;
  target.click();
}

// Google sign-in swaps steps without a full page load, so watch every step.
new MutationObserver(clickTarget).observe(document.documentElement, {
  childList: true,
  subtree: true,
});
clickTarget();
