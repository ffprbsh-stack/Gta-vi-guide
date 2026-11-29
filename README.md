# Leonida Guide

An unofficial companion app for GTA VI: map of Leonida's regions, collectibles tracker, and a mission list with a spoiler toggle. Built with Capacitor (web app wrapped as a native Android app).

> Fan-made. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Don't add Rockstar logos, artwork or trailer images.

## Get the APK

Every push to `main` builds a signed APK and AAB on GitHub Actions:

1. Open the **Actions** tab → latest **Build Android** run → download **leonida-guide-android**.
2. Unzip it and install `leonida-guide.apk` on your phone (allow "install unknown apps").

To make a public release with the files attached: `git tag v1.0.0 && git push --tags`.

The `.aab` file is the one you upload to Google Play.

## Add content

All game content is in `src/data.js`. Replace every `TODO` with information verified from actual play: mission summaries, collectible names, types, regions and hints. Progress is saved on the phone.

## Run locally

```bash
npm install
npm run dev          # preview in a browser
npm run sync         # build and copy into the Android project
npx cap open android # open in Android Studio
```

## Signing key

Until the secrets below are added, builds produce `leonida-guide-TEST.apk`: installable for testing, but not for Google Play.

Create a key once (needs Java installed):

```bash
keytool -genkeypair -v -keystore leonida-guide-release.jks -alias leonida \
  -keyalg RSA -keysize 4096 -validity 10000
base64 -w0 leonida-guide-release.jks   # copy the output into ANDROID_KEYSTORE_BASE64
```

The release build needs these repository secrets (Settings → Secrets and variables → Actions):

| Secret | What it is |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | the `.jks` file, base64-encoded |
| `ANDROID_KEYSTORE_PASSWORD` | keystore password |
| `ANDROID_KEY_ALIAS` | key alias |
| `ANDROID_KEY_PASSWORD` | key password |

Keep a backup of the keystore and passwords somewhere safe. Google Play needs the same key for every update. Never commit the `.jks` file.
