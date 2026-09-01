# Slist Android

The Android application is a Capacitor package that always loads the web application bundled in the APK. It does not use a hosted web application as its startup source.

Network access remains available for optional integrations and sync providers such as WebDAV, Dropbox, and SuperSync. The core application and local data work without a network connection.

## Build

From the repository root:

```bash
npm install
npm run dist:android
```

For a production build:

```bash
npm run dist:android:prod
```

Both commands build the Angular application, copy `dist/browser` into the native project with Capacitor, and then assemble the APK.

See [README_OFFLINE.md](./README_OFFLINE.md) for additional development details.
