const PASSKEY_PROMPT_PATH = "/v3/signin/challenge/pk/presend";

// One click per visit: a cancelled passkey dialog leaves the button on the page.
let clicked = false;

function findContinueButton() {
  return [...document.querySelectorAll("button")].find(
    (button) => button.textContent.trim() === "Continue" && !button.disabled,
  );
}

function clickContinue() {
  if (location.pathname !== PASSKEY_PROMPT_PATH) {
    clicked = false;
    return;
  }
  if (clicked) return;

  const button = findContinueButton();
  if (!button) return;

  clicked = true;
  button.click();
}

// Google sign-in swaps steps without a full page load, so watch every step.
new MutationObserver(clickContinue).observe(document.documentElement, {
  childList: true,
  subtree: true,
});
clickContinue();
