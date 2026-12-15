# Signing DikNaath for Play Store release

Android Studio can build a **debug APK** for this project right away with
zero setup — it always uses the IDE's own auto-generated debug keystore.

A **release build** (needed to publish on the Play Store, or to distribute
a properly-signed APK/AAB) needs a real signing key that only you hold.
This is a one-time step.

## 1. Generate a keystore (one command, one time)

Open a terminal in this project folder and run:

```
keytool -genkeypair -v -storetype PKCS12 -keystore diknaath-release.keystore -alias diknaath -keyalg RSA -keysize 2048 -validity 10000
```

It will ask for a store password, a key password, and some identity
details (name, organization, etc.) — these can be anything, they're not
shown to users. **Keep the resulting `diknaath-release.keystore` file and
both passwords safe** — if you lose them, you can never publish an update
to the same app listing again.

## 2. Point Gradle at it

Open `gradle.properties` in the project root and fill in:

```
RELEASE_STORE_FILE=../diknaath-release.keystore
RELEASE_STORE_PASSWORD=your-store-password
RELEASE_KEY_ALIAS=diknaath
RELEASE_KEY_PASSWORD=your-key-password
```

(If you saved the keystore file somewhere else, adjust the path.)

## 3. Build

In Android Studio: **Build → Generate Signed Bundle / APK…**, or just
**Build → Build Bundle(s)/APK(s) → Build Bundle(s)** / **Build APK(s)** —
Gradle will now sign release builds with your real key automatically.

---

**Never commit `diknaath-release.keystore` or real passwords to a public
repository.** The `.gitignore` in this project already excludes `*.keystore`
and `local.properties` for you.
