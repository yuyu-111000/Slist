# Offline Android Package

Slist uses `CapacitorMainActivity` as its only launcher activity. Capacitor serves the files copied from `dist/browser` into `android/app/src/main/assets/public`, so application startup does not depend on a remote website.

## Development build

```bash
npm install
npm run dist:android
```

## Production build

```bash
npm run dist:android:prod
```

## Install with ADB

```bash
npm run install:android
```

The Android package still requests network access because users may explicitly enable integrations or a sync provider. Those features are optional and are not required to start or use the local application.
