# CineVerse

A cross-platform movie discovery and universe explorer starter app built with Expo, React Native and TypeScript.

## Included in this first prototype
- Cinematic dark UI and five-tab navigation
- Home screen with featured movie and discovery sections
- Search by title, cast, genre and industry
- Starter sample catalog spanning Hollywood, Bangladesh, Bollywood and Indian cinema
- Movie detail pages with cast, universe and connected movie examples
- Universe directory
- Local-only community comment prototype
- Guest profile screen

## Run locally
1. Install Node.js LTS: https://nodejs.org/
2. Extract this folder.
3. Open the folder in VS Code.
4. In the VS Code terminal run:
   ```bash
   npm install
   npx expo start
   ```
5. Install Expo Go on your Android or iPhone and scan the QR code.

## Run on desktop (web browser)
```bash
npm run desktop
```
This starts Expo for web and opens the app in your default browser (usually `http://localhost:8081`). Resize the browser window or use DevTools device emulation to see how the phone layout behaves. You can also press `w` in the Expo terminal to launch the web target, or build a static copy with `npx expo export --platform web` (output goes to `dist/`).

## Useful scripts
- `npm run desktop` / `npm run web`: run the app in a desktop browser.
- `npm run android` / `npm run ios`: run on a device or emulator.
- `npm run typecheck`: run the TypeScript compiler check.


## Important
This is a starter prototype, not a production-ready movie database. Movie records and ratings are sample content, some poster URLs are illustrative, comments are local-only, and no music is played. Before public release, connect licensed/current data sources, verify all poster assets and movie relationships, implement authentication and shared comments, and secure API keys on a backend.

## Build
Use Expo Application Services (EAS) for Android and iOS builds: https://docs.expo.dev/build/introduction/
