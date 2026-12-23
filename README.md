# Google Passkey Auto-Continue

A Chrome extension that speeds up the Google sign-in that `gcloud auth login` opens. It does four steps:

1. On the account chooser, it clicks your `@citylitics.com` account. It does this only for the gcloud CLI sign-in.
2. On the passkey prompt (`accounts.google.com/v3/signin/challenge/pk/presend`), it clicks `Continue`.
3. On the consent page (`accounts.google.com/signin/oauth/v3/consent`), it clicks `Allow`. It does this only for the gcloud CLI sign-in.
4. On the success page (`docs.cloud.google.com/sdk/auth_success`), it closes the tab.

On a WatrHub pull request checks page (`github.com/WatrHub/<repo>/pull/<n>/checks`) or check run page (`github.com/WatrHub/<repo>/runs/<id>`), it also opens the `View more details on Google Cloud Build` link in the same tab. It opens each build one time per tab, so the Back button returns to GitHub.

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
- The extension finds the account by the `data-identifier` attribute on the account chooser.
- The extension finds `Allow` by the `submit_approve_access` id on the consent page.
- The extension clicks one time per visit. If you cancel the passkey dialog, click `Continue` yourself.

## Icon

The source file is `icons/icon.svg`. If you change it, run this command to make the PNG files again:

```sh
for s in 16 32 48 128; do rsvg-convert -w $s -h $s icons/icon.svg -o icons/icon$s.png; done
```
