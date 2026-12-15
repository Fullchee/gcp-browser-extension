# Google Passkey Auto-Continue

A Chrome extension that clicks `Continue` on the Google sign-in passkey prompt.
`gcloud auth login` opens this prompt at `accounts.google.com/v3/signin/challenge/pk/presend`.

The extension clicks only the `Continue` button. You approve the passkey dialog (Touch ID or a security key) yourself.

## Install

Run the setup wizard in a terminal. It copies this folder path to your clipboard, opens `chrome://extensions`, and lists the clicks.

```sh
./scripts/setup.sh
```

To install by hand, do these steps:

1. Open `chrome://extensions`.
2. Turn on Developer mode.
3. Click Load unpacked.
4. Select this folder.

## Limits

- The extension finds the button by its English label, `Continue`.
- The extension clicks one time per visit. If you cancel the passkey dialog, click `Continue` yourself.
