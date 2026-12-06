# Fix log (homework app)

Every fix to the homework app (`huiswerk/`, plus the Drumsheet player it embeds), so the new app
that will replace it can avoid the same problems. Newest first. Per fix: what students saw, why it
happened, what fixed it, and what to watch for in the new app.

## 2026-12-02 · iPhone: no clear way to install the app
- **Symptom:** a student and teacher couldn't find how to install the app on an iPhone.
- **Cause:** iOS has no install prompt (`beforeinstallprompt` doesn't exist there), so the
  "📲 Installeer de app" button only ever appears in Chrome on Android/pc. The only iPhone hint was a
  small line under the reminders, shown only when push was set up.
- **Fix:** on iPhone/iPad, when not running from the home screen, a card at the top explains the steps
  (Share → Add to Home Screen → Open as Web App → Add), in Dutch or English; ✕ hides it per device
  (`localStorage`). Commit `8c0c8a8`.
- **New app:** detect iOS + not standalone (`navigator.standalone` / `display-mode: standalone`) and
  show manual home-screen steps; push notifications on iPhone also only work from the home screen (iOS 16.4+).

## 2026-12-02 · iPhone: groove player plays (cursor moves) but no sound
- **Symptom:** in the homework page the groove player ran, but silently, on an iPhone. The same groove
  opened in Drumsheet itself did have sound.
- **Cause:** the player uses Web Audio plus `unmute.js` so it plays through the iOS silent switch. On iOS,
  `unmute.js` suspends the AudioContext as soon as its frame loses focus (`document.hasFocus()`). The
  homework page took focus back from the player iframe after every tap (`f.blur(); window.focus();`)
  to detect which player was in use, so the sound was cut immediately.
- **Fix:** don't touch the iframe's focus; follow the player's own `{type: "drumsheet-play", playing: true}`
  postMessage to stop the previously playing groove. Commit `d80d4d8`.
- **New app:** never steal focus from an embedded audio player on iOS; use messages between page and
  player instead. Web Audio on iOS needs a user tap and a silent `<audio>` track to play with the silent switch on.
