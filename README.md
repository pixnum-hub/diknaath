# DikNaath — Android Project

This is a ready-to-build Android Studio project that wraps the DikNaath
Vastu Compass PWA in a native Android app shell. Every PWA file (HTML,
CSS, JS, icons) ships bundled inside the app under
`app/src/main/assets/www/` — the app works fully offline and needs no
external hosting.

## Opening the project

1. Android Studio → **Open** → select this `DikNaath` folder.
2. Let Gradle sync finish (first sync downloads a few dependencies —
   needs an internet connection, happens automatically).
3. **Build → Build Bundle(s)/APK(s) → Build APK(s)** for a debug APK, or
   **Build Bundle(s)** for an `.aab`.

That's it — no code changes, no manual configuration needed for a debug
build or an unsigned-for-release-but-functional release build.

## Debug vs Release

- **Debug APK**: signed automatically with Android Studio's built-in
  debug key. Perfect for installing on your own phone / testing.
- **Release APK/AAB**: for Play Store publishing you need your own
  signing key — see **SIGNING.md** for the one-time setup (one terminal
  command). Until you do that, release builds still succeed (they fall
  back to debug signing), they just aren't suitable for the Play Store.

## Where things are

| What | Where |
|---|---|
| App icon source artwork | `playstore-icon-512.png` (also in `res/mipmap-*`, `res/drawable/ic_launcher_foreground.png`) |
| The actual app (PWA files) | `app/src/main/assets/www/` |
| Native Android wrapper | `app/src/main/java/com/manikroy/diknaath/MainActivity.java` |
| App name / package ID | `app/build.gradle` (`applicationId`), `res/values/strings.xml` (`app_name`) |
| Version number | `app/build.gradle` (`versionCode` / `versionName`) — bump these before each new release |

## Updating the app content later

If you change `index.html` / `manifest.json` / `sw.js` / icons, just
replace the matching files in `app/src/main/assets/www/` and rebuild —
no other changes needed.

## A note on permissions

The app requests **no permissions at all**. Everything — the app, its
fonts and its icons — ships inside the APK/AAB, so it never needs the
internet. The live compass works through the standard web
`deviceorientation` API, which Android WebView exposes without any
runtime permission prompt. Auto-backup is switched off so a license
and Device ID can't be copied onto a different phone by a restore.
