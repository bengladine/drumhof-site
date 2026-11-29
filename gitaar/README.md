# Gitaar oefenen (drumhof.com/gitaar)

Ben's own guitar practice page. Not linked from the site, `noindex`.

- Sign in with Google (same account as the teacher page; sign-in is shared on drumhof.com).
- **+ Toevoegen**: a song (🎵) or an exercise (📝, "Leraar / bron" instead of artist): tuning, capo, bpm,
  Ultimate Guitar link, YouTube link, the tab pasted in, and/or PDFs and photos (a teacher's sheet; photos are shrunk to 1800 px JPEG).
  Only a PDF/photo and no tab text = one part "Heel de oefening".
- Headings in the tab (`[Intro]`, `[Riff 1]`, `[Chorus]`…) split it into parts. Missing one? Type a line like `[Riff 2]` above it.
  Same heading twice → "Chorus (2)"; an empty repeated heading shows the first one's text.
- **📌 Vastzetten** on a part puts it at the top under "Nu oefenen". Tapping it (or **▶ Oefen**) opens the
  practice screen `#/oefen/<id>/<part>`: tab (A−/A+ size), PDF pages (🔍 Groter), tempo ladder (metronome + ticks),
  video from the part's start time, **✓ Kan ik**, ← / → to the other pinned parts. Phone/browser back returns to the
  list at the same scroll position; long-press / ctrl-click opens a part in a new tab. The screen stays on (wake lock).
- ⚙︎ Instellen per part: tempos, video start, PDF pages for this part (`2-3`), a note.
- pdf.js 3.11.174 is self-hosted in `lib/` (loaded only when a PDF is shown).
- Installable as its own app "Gitaar" (`manifest.webmanifest`, scope `/gitaar/`, icons in `img/`): 📲 App button on
  Chrome/Android (browser prompt) and iPhone (steps for Safari → Zet op beginscherm). `sw.js` = network first, cached copy
  offline; Firestore uses persistentLocalCache so songs and PDFs opened before also work without internet.
- `?demo`: try it without signing in; everything stays in that browser.

## Data (Firebase, project drumhof-a1836)
- `private/_gitaar` {days: ["2026-11-28", …]}: practice streak.
- `private/_gitaar/songs/<id>` {artist, title, tuning, capo, bpm, ug, video, notes, tab, created, updated,
  kind ("liedje"|"oefening"), files: [{id, name, mime, size}],
  sections: {<part-key>: {pin, done, tempos, ticks, start, pages, note}}}. Part key = heading as slug (`riff-1`, `chorus-2`).
- `private/_gitaar/files/<id>` {name, mime, size, item, chunks} + `/chunks/<n>` {d}: the file as base64 in ≤900 kB pieces
  (Firestore docs max 1 MB; no Firebase Storage needed). Max 15 MB per file. Removing a file or the item deletes the chunks.
- Covered by the existing rule `match /private/{document=**}` (teacher only), so no rule change is needed
  and the full tabs stay private. Renaming a heading in the tab gives that part a new key (pin/ticks start over).
