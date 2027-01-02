# PrivacyClipboard website

The marketing site for [PrivacyClipboard](https://github.com/hamiltonnBC/PrivacyClipboard). Plain HTML, CSS and JS, with no build step.

```bash
python3 -m http.server 8731
```

Then open http://127.0.0.1:8731.

## Files

| File | What it is |
|---|---|
| `index.html` | All content. Features with their own row are `<article class="feature">`; the tabbed ones live in a `<div class="viewer">`. |
| `privacy.html` | The privacy policy. Update it, and its effective date, whenever the app or site handles data differently. |
| `styles.css` | Colours at the top (light and dark), then layout. System fonts, no web fonts. |
| `site.js` | Plays each recording while it is on screen, switches the hero to its dark recording in dark mode, and runs the tabs. |
| `assets/clips/` | Screen recordings of the real app (`name.mp4`) and a poster frame for each (`name.jpg`). |
| `assets/logo.png` | Copied from `Designs/PrivacyClipboard/privacyClipboardLogo-transparent.png` in the app repo. |

## The recordings

Every clip is a recording of the app itself, made from a Debug build launched with `enable-testing` (in-memory history, Vault and rules), driven by a UI test over a plain backdrop. The data in them is made up.

To add or replace one, drop `name.mp4` and `name.jpg` into `assets/clips/` (1600 px wide, H.264, no audio) and point a `<video>` or a tab's `data-clip="name"` at it.

## Keeping it in sync with the app

The feature copy follows the in-app Guide (`PrivacyClipboardKit/Sources/PrivacyClipboardKit/Guide/GuideSettingsView.swift`). Update both when a feature changes.

## Hosting

Live at [privacyclipboard.com](https://privacyclipboard.com), on GitHub Pages from `main` / root. Every push to `main` publishes. The `CNAME` file holds the domain; its DNS is at Namecheap.
