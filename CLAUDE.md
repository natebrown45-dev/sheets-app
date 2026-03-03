# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Start the dev server (Expo Go on device)
npm start

# Start with cache cleared
npm start -- --clear

# Run TypeScript type checking
npx tsc --noEmit
```

To run on a physical iOS device, install the **Expo Go** app and scan the QR code from `npm start`.

> Building a native iOS binary requires a Mac with Xcode. This project is configured for Expo Go development.

## Configuration

Before running, fill in `src/config.ts`:

- `GOOGLE_CLIENT_ID` — iOS OAuth 2.0 Client ID from Google Cloud Console
- `SHEET_ID` — the ID from your Google Sheet URL (`/spreadsheets/d/<SHEET_ID>/edit`)
- `SHEET_RANGE` — sheet tab and optional cell range (default: `'Sheet1'`)

The `bundleIdentifier` in `app.json` (`com.yourname.sheetsapp`) must match the bundle ID used when creating the OAuth Client ID in Google Cloud.

## Architecture

The app is a single-screen stack with no navigation library — auth state in `App.tsx` determines which screen renders.

```
App.tsx                  # Auth state router — boots from SecureStore, handles OAuth response
src/
  config.ts              # Runtime config: Client ID, Sheet ID, range
  services/
    sheets.ts            # fetchSheetData(accessToken) → SheetRow[]
  screens/
    SignInScreen.tsx      # Google sign-in button; shown when no token
    SheetScreen.tsx       # FlatList of cards; shown when token present
  components/
    RowCard.tsx           # Renders one spreadsheet row; first row of sheet is treated as headers
```

**Auth flow:** `expo-auth-session/providers/google` drives Google OAuth. The access token is persisted in `expo-secure-store`. When the token expires (401 from Sheets API), the app clears storage and returns to SignInScreen. There is no refresh token — the user must sign in again.

**Data flow:** `fetchSheetData` calls the Sheets API v4 `/values/{range}` endpoint. Row 0 of the response is treated as column headers; rows 1+ are rendered as `RowCard` components. Pull-to-refresh re-fetches the data.

## Google Cloud Requirements

- Sheets API must be enabled on the Google Cloud project
- OAuth consent screen must be configured (External, with your Google account added as a test user while in development)
- OAuth Client ID must be of type **iOS** with the matching bundle identifier

## Node.js

This project requires **Node.js v20 LTS**. Node v22+ causes compatibility issues with Expo SDK 55.
