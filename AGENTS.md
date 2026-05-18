Quick facts
- This is an Expo (managed) React Native app. Entrypoint: `index.js` -> `App.js`.
- Start the dev server with the npm scripts in package.json (uses the local Expo CLI):
  - `npm install` (or `npm ci` if you add a lockfile)
  - `npm run start` (opens Expo dev tools)
  - `npm run android` (runs `expo start --android`, requires Android emulator or Expo Go on a device)
  - `npm run web` (runs `expo start --web`)
  - `npm run ios` is present but only works on macOS with Xcode.

Must-know project details
- app configuration is in `app.json` (Expo SDK projectId is set under `extra.eas.projectId`).
- This is a managed Expo project. Do NOT run `expo prebuild` / `eas build` / eject unless you know you want to create native `android/ios` folders and manage native code & credentials.
- Android manifest options are in `app.json` (permissions, `usesCleartextTraffic: true`, package id `com.josias.freed`).

Where to look for the important code
- App wiring: `index.js` (registerRootComponent) and `App.js` (navigation + settings).
- Screen WebViews that drive the app behavior:
  - `screens/YouTubeScreen.js` uses `scripts/youtube.js` (the injected JS template `youtubeScript(settings)`).
  - `screens/InstagramScreen.js` uses `scripts/instagram.js` (the injected JS template `instagramScript(settings)`).
- Settings persistence key: AsyncStorage key `freed_settings` (see `App.js`). Clear this key to reset app settings when debugging.

Editing/instrumentation notes agents commonly miss
- The WebView scripts are template functions that return a JavaScript string. If you edit `scripts/*.js`, ensure you return a valid template literal string (no stray backticks) and keep the exported function signature: `export const youtubeScript = (settings) => `...`;
- `InstagramScreen` passes extra headers and webview options (Accept-Language header, `sharedCookiesEnabled`, `thirdPartyCookiesEnabled`, `mixedContentMode`, etc.). If you change these props, expect different network/auth behaviour in the embedded site.
- The app relies on a mobile user-agent override (see `CHROME_USER_AGENT` in the screens). Removing or changing it will change what the remote site serves.

Runtime & debugging tips
- To reproduce the behaviour seen in the app quickly: run `npm run web` and open the browser WebView emulation, or `npm run android` with an emulator + Expo Go.
- If injected scripts don't run, check:
  - The `injectedJavaScript` prop receives the result of the script function called with the active settings (see `App.js` settings flow).
  - WebView props like `javaScriptEnabled`, `domStorageEnabled`, and cookie flags — `InstagramScreen` explicitly sets these.
- To reset stored settings during development: clear AsyncStorage (`freed_settings`) from code or uninstall the app / clear app data in Expo Go.

Common pitfalls
- Don't assume native projects exist. There are no `android/` or `ios/` directories by default — it's managed Expo.
- `npm run ios` will fail on non-macOS hosts. Use `npm run web` or `npm run android` on Windows/Linux.
- There is no test, lint, or typecheck config in the repo. Run only the npm scripts present.

Files worth opening first when changing behavior
- `App.js` — settings loading, default settings, where screens are mounted.
- `screens/YouTubeScreen.js` and `scripts/youtube.js` — video-site DOM/CSS injection logic.
- `screens/InstagramScreen.js` and `scripts/instagram.js` — Instagram DOM/CSS injection logic and headers.

If you need to build or publish
- Building with EAS/Expo requires linking the project to an Expo account and providing credentials; app.json has an `eas.projectId` but no EAS config in repo. Confirm org/project setup before attempting builds.

Where to add further instructions
- If you add CI, linters, or typechecks, add short run commands here (one-liners). Keep this file minimal: only repository-specific commands and gotchas.
