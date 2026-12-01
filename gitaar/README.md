**Moved (2026-12-01): the guitar app is now Practime, https://practime.app (repo bengladine/practice-app).** The data was
copied there (practice-app `migrate/`); the original stays in Firebase drumhof-a1836 `gitaar/` as a backup.
`index.html` here only forwards (keeping `?invite=` and `#/…`), and `sw.js` removes the old offline worker.
The old app's code is in the git history.

# Gitaar oefenen (drumhof.com/gitaar)

Guitar practice app. Not linked from the site, `noindex`. Ben's own, and shareable with people he adds (👥 Delen).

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
- **Toonladders & akkoorden** (generated, nothing to paste; stored as items with `kind` "toonladder" / "akkoorden", one part `main`):
  - 🎼 Toonladder: root + scale (majeur, mineur, pentatonisch mineur/majeur, blues, harmonisch mineur, dorisch, mixolydisch)
    + position. Position n = start on scale degree n on the low E string, 2 notes per string for 5-note scales (the 5 boxes;
    blues adds the b5 inside the box), 3 per string for 7-note scales; also "1 octaaf" and "Hele hals" (frets 0–15).
    Fretboard diagram (notes / intervals / no names), tab up and down, ▶ tempo plays it in eighths and lights up each note.
  - ♯ Akkoorden, two modes (`mode`):
    - "posities": one chord all over the neck. `family` "caged" = the 5 open shapes (C/A/G/E/D) moved to the root
      (maj, min, 7, m7, maj7); "gbe"/"dgb"/"adg" = triads on 3 strings, every inversion with a span ≤ 3 frets
      (maj, min, dim, aug, sus2, sus4). Sorted low → high; ▶ walks up and back down, the shape lights up on a
      whole-neck chord-tone map that scrolls along. Fields {mode, root, qual, family, beats}.
    - "wisselen" (default for older items): pick chords from the built-in list (open, 7, maj7/m7, sus/add, barré, power) or a custom
    `naam=x32010`; chord diagrams; ▶ tempo = click + strum, changes every 1/2/4/8 beats; "1 minuut wisselen" counter
    with record (`sections.main.best`, `runs`).
  - Fields: {kind, title, root, type, pos} or {kind, title, chords: ["G","C","Hendrix=x76780"], beats}.
  - ♯ Akkoorden · "schema" (progression): `prog` in roman numerals (I–VII, lowercase = minor, b/# before,
    7 / maj7 / m7 / ° / sus after; 32 presets in `PROGS`, grouped by style; ø / m7b5 = half-diminished), `root` = key, `style` "open" (from the chord list, else barré) /
    "barre" (E- or A-shape) / "drieklank" (G-B-e triads, each one closest to the previous). Roman numeral above each chord.
  - 🎯 Noten op de hals (`kind` "noten"): "zoeken" = tap every <note> on an empty neck (frets 0–5/12/15), wrong taps show
    and play the note you hit, record per note in `sections.main.best`, time ladder (60/40/25 s) ticks itself;
    "flits" = `prompt` "naam" / "beide" (name + sound) / "geluid" (ear training: sound only, name revealed after);
    🎤 = the phone listens (getUserMedia, YIN pitch detection every 45 ms, same note 3 frames in a row, own sounds
    ignored for ~1.4 s): right = green and straight to the next, score + average time; without the mic: every t seconds a note (naturals or all 12, optionally with the string), answer shown + played at ¾ t.
- **Chord sheets**: a tab text with inline chords (`A[G]mazing [C]grace`, ChordPro style) is shown as chords above
  the lyrics, with − / + to transpose (`transpose` on the song, spelled like the new key), "Alleen akkoorden",
  and the song's chords as tappable diagrams. A line that is only a chord (`[G]`) is not a heading.
- **📚 Liedjes zonder copyright**: 16 public-domain songs (traditional, or old enough) with chords + lyrics in
  `PD_SONGS`; one tap adds one as a normal song (`pd: true`).
- **Adding a song = search**: the artist field suggests artists as you type (iTunes Search API, no account; fetch, JSONP
  as fallback), the title field suggests that artist's songs, or 📀 Albums → album → track. Picking a track fills title,
  album, year, cover (`album`, `year`, `artwork`, `durationMs`), the lyrics (LRCLIB with album + duration), an Ultimate
  Guitar search link, and the chords when the song is in `SONGBOOK`. Everything can still be typed/pasted by hand.
- **Song facts** (only empty fields are filled): tempo from Deezer's open API (JSONP; not for 6/8-type songs, where
  the metronome counts eighths) or 👆 tap tempo; capo / tuning / key / time signature from a pasted tab's header
  ("Capo: 2nd fret", "Tuning: Drop D", "Key: Em", "6/8"); otherwise the key is guessed from the chords
  (`guessKey`: diatonic chords of each of the 24 keys + tonic at start/end; power chords fit major and minor).
  `key` is shown as "Toonsoort Em (klinkt als F#m)" with a capo.
- **Tabs**: picking a track also looks the song up on Songsterr (open search API `songsterr.com/api/songs?pattern=`)
  and stores the direct link (`songsterr`). Buttons "Akkoorden (UG)" / "Tab (UG)" (search with type 300 / 200) /
  "Songsterr" in the form and on the song; "📋 Plak tab uit klembord" pastes a copied tab. Tab content itself is never
  fetched (no open API, copyrighted).
- **💡 Liedjes kiezen**: "Bekende nummers" = `SONGBOOK` (33 well-known songs, chords/capo/bpm only, no lyrics in the
  code; lyrics are looked up after adding) and "Zonder copyright" = `PD_SONGS`.
- **Lyrics**: `lyrics` + `lyricsSource` on a song. A new song without lyrics looks them up after saving (LRCLIB
  `api/get` → `api/search`, then lyrics.ovh), also "🔎 Tekst opzoeken" in the form and "🔎 Tekst zoeken" on a song.
  Only artist + title are sent; the text is stored in the private Firebase. Shown as a collapsible "📝 Songtekst" card.
- Sound: Karplus-Strong plucked strings (noise burst through a one-period delay line, generated per note and cached,
  pitch corrected with playbackRate to < 1 cent), through a compressor. Tap any chord diagram to hear it strummed,
  tap a note on a fretboard to hear that note; ▶ uses the same sound.
- **Visual metronome**: whenever a metronome / play-along runs (`metro.visual` {t0, bpm, bar, groups, maat}), a bar at
  the bottom shows a wooden metronome whose pendulum is at the end of its swing on every click (angle = 26°·cos(π·beats),
  from the audio clock minus output latency; the weight sits higher for slow tempos), one dot per beat of the bar
  (orange = beat 1, amber = start of a group of three), the bpm and ■ Stop. Note games don't show it.
- **Time signature** (`maat` on a song, override per part in ⚙︎): 4/4, 3/4, 2/4, 6/8, 12/8, 9/8, 5/4, 7/8. The metronome
  counts that many clicks per bar (x/8: the eighths), high click on 1, middle click on each group of three in 6/8 / 9/8 / 12/8.
- ⚙︎ Instellen per part: tempos, video start, PDF pages for this part (`2-3`), a note.
- pdf.js 3.11.174 is self-hosted in `lib/` (loaded only when a PDF is shown).
- Installable as its own app "Gitaar" (`manifest.webmanifest`, scope `/gitaar/`, icons in `img/`): 📲 App button on
  Chrome/Android (browser prompt) and iPhone (steps for Safari → Zet op beginscherm). `sw.js` = network first, cached copy
  offline; Firestore uses persistentLocalCache so songs and PDFs opened before also work without internet.
- `?demo`: try it without signing in; everything stays in that browser.

## Data (Firebase, project drumhof-a1836)
One folder per person (Firebase uid), separate from the drum homework and the bookkeeping:
- `gitaar/<uid>` {days: […]}: practice streak.
- `gitaar/<uid>/songs/<id>`: songs, exercises, scales, chords, note games (kind, tab, lyrics, sections {pin, done, tempos, ticks, best, …}).
- `gitaar/<uid>/files/<id>` {name, mime, size, chunks} + `/chunks/<n>` {d}: PDFs/photos as base64 in ≤900 kB pieces.
- `gitaarAccess/<e-mail>` {added, invite?}: who may use the app besides the teacher.
- `gitaarInvites/<code>` {created}: the invite link `drumhof.com/gitaar/?invite=<code>` (random 20 characters).
  Whoever opens it and signs in with Google gets `gitaarAccess/<their e-mail>` (rules check the code exists) and their
  own empty app. 👥 Delen (teacher only): make/send the link, "Nieuwe link maken" (old one stops working, people already
  in stay in), list of people with ✕, or add someone by e-mail.

Rules (block in the Firestore rules, before the last two `}`; the app shows it to the teacher until it is published):
```
function gitaarAllowed() {
  return request.auth != null && request.auth.token.email_verified == true
    && (isTeacher() || exists(/databases/$(database)/documents/gitaarAccess/$(request.auth.token.email.lower())));
}
match /gitaar/{uid}/{document=**} { allow read, write: if gitaarAllowed() && request.auth.uid == uid; }
match /gitaarAccess/{email} {
  allow get: if request.auth != null && request.auth.token.email.lower() == email;
  allow create: if request.auth != null && request.auth.token.email_verified == true
    && request.auth.token.email.lower() == email
    && request.resource.data.keys().hasOnly(["added", "invite"]) && request.resource.data.invite is string
    && exists(/databases/$(database)/documents/gitaarInvites/$(request.resource.data.invite));
  allow read, write: if isTeacher();
}
match /gitaarInvites/{code} { allow read, write: if isTeacher(); }
```
Before that, the teacher's data was in `private/_gitaar`; the first load after the rules are published copies it to
`gitaar/<uid>`, checks it, then removes the old copy. Someone signed in but not added sees "nog geen toegang".
