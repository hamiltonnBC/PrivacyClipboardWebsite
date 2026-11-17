# PrivacyClipboard website

The marketing site for [PrivacyClipboard](https://github.com/hamiltonnBC/PrivacyClipboard). Plain HTML, CSS and JS, with no build step.

```bash
python3 -m http.server 8731
```

Then open http://127.0.0.1:8731.

## Files

| File | What it is |
|---|---|
| `index.html` | All content. Each feature is a `<section class="feature">`. Add `flip` to put the demo on the left. |
| `styles.css` | Design tokens at the top (light and dark), then layout, then the mock app UI used by the demos. |
| `demos.js` | One small script per `<figure data-demo="…">`. It plays while the figure is on screen and loops. With reduced motion on, it shows the final frame. |
| `assets/logo.png` | Copied from `Designs/PrivacyClipboard/privacyClipboardLogo-transparent.png` in the app repo. |

## Replacing a demo with a real recording

Each demo is an HTML mock of the app, so it stays sharp and light. To use a screen recording instead, replace the figure's `.win` with:

```html
<video src="assets/redaction.mp4" autoplay muted loop playsinline></video>
```

Then remove the figure's `data-demo` attribute.

## Keeping it in sync with the app

The feature copy follows the in-app Guide (`PrivacyClipboardKit/Sources/PrivacyClipboardKit/Guide/GuideSettingsView.swift`). Update both when a feature changes.

## Hosting

Any static host works. For GitHub Pages: push this repo, then go to Settings → Pages → Deploy from branch → `main` / root.
