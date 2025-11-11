# Sense - Somatic Mindfulness App

A beautiful React Native mobile application for somatic mindfulness practice, built with Expo and Convex.

## Features

- 🧘‍♀️ **Somatic Check-Ins**: Daily practice tracking with "I am noticing [sensation] in [body part] and experiencing [emotion]"
- 🎯 **Level Progression**: Unlock Level 2 after consistent practice
- 📊 **Progress Tracking**: Monitor streaks, total check-ins, and daily goals
- 🔔 **Smart Notifications**: Scheduled reminders for mindfulness practice
- 🔒 **Biometric Auth**: Face ID / Touch ID support
- ☁️ **Real-time Sync**: Convex backend for instant data synchronization
- 📱 **Offline Support**: Queue check-ins when offline, sync automatically
- 🎨 **Beautiful UI**: Violet Bloom theme with smooth animations

## Tech Stack

- **Frontend**: React Native 0.81.5 with Expo SDK 54.0.23
- **Language**: TypeScript 5.9.3
- **Styling**: NativeWind 4.2.1 (Tailwind CSS for React Native)
- **Backend**: Convex (serverless, real-time)
- **Navigation**: Expo Router (file-based routing)
- **Animations**: React Native Reanimated
- **Storage**: AsyncStorage (offline queue)
- **Notifications**: Expo Notifications
- **Biometrics**: Expo Local Authentication
- **Platform**: Windows 11 development, Android-first via Expo Go

## Project Structure

```
sense/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Authentication flow
│   ├── (tabs)/            # Main app tabs
│   ├── modal/             # Modal routes (check-in)
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry point
├── components/            # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   └── Dropdown.tsx
├── convex/               # Convex backend
│   ├── schema.ts         # Database schema
│   ├── users.ts          # User queries/mutations
│   └── checkIns.ts       # Check-in queries/mutations
├── lib/                  # Utilities & constants
│   └── constants.ts      # Sensations, body parts, emotions
├── hooks/                # Custom React hooks
├── assets/               # Images, icons, fonts
└── global.css            # Tailwind styles

## Getting Started

### Prerequisites

- Node.js 22+ and npm (tested with Node.js v22.21.0)
- **For Android**: Android Studio + Android SDK OR an Android device with Expo Go app
- **For iOS**: macOS with Xcode (not available in this Windows development environment)
- Convex account (free tier available)

### Windows-Specific Notes

This project is configured for **Android-first development on Windows 11**:
- Expo Go is the fastest development path (no Android Studio needed)
- iOS development requires macOS (deferred until cross-platform testing phase)
- See [QUICKSTART_WINDOWS.md](QUICKSTART_WINDOWS.md) for detailed Windows setup guide

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up Convex** (requires interactive terminal):
   ```bash
   npx convex dev
   ```
   Follow the prompts to:
   - Login or create a Convex account (free)
   - Create a new project called "sense"
   - Convex will auto-generate `.env.local` with your deployment URL

   **Keep this terminal running** - Convex dev watches for changes

3. **Choose your development path**:

   #### Option A: Expo Go (Fastest - Recommended for Windows)

   **Best for**: Quick development, testing UI and basic features

   1. Install "Expo Go" app on your Android phone (Google Play Store)
   2. Start dev server:
      ```bash
      npm start
      ```
   3. Scan the QR code with Expo Go app
   4. App loads instantly on your phone!

   **Limitations**: Some native features (biometrics, advanced notifications) won't work until you build a custom development build

   #### Option B: Android Studio (Full Native Features)

   **Best for**: Full feature development, production builds

   1. Install Android Studio from https://developer.android.com/studio
   2. Install Android SDK (API 33+) via SDK Manager
   3. Create Android Virtual Device (AVD) or connect real device
   4. Generate native Android files:
      ```bash
      npx expo prebuild --platform android
      ```
   5. Run on emulator/device:
      ```bash
      npm run android
      ```

   #### Option C: EAS Build (Cloud Building)

   **Best for**: Building production APKs without local Android Studio

   1. Install EAS CLI:
      ```bash
      npm install -g eas-cli
      ```
   2. Login to Expo account:
      ```bash
      eas login
      ```
   3. Configure project:
      ```bash
      eas build:configure
      ```
   4. Build development client:
      ```bash
      eas build --profile development --platform android
      ```

## Development

- `npm start` - Start Expo development server (use with Expo Go)
- `npm run android` - Run on Android emulator/device
- `npx expo prebuild --platform android` - Generate native Android code
- `npx convex dev` - Start Convex backend (keep running in separate terminal)

## Color Palette

The app uses the **Violet Bloom** design system - a calming violet theme:

- **Primary**: `#7033ff` (Violet - main brand color)
- **Secondary**: `#edf0f4` (Light gray - surfaces)
- **Accent**: `#e26bff` (Bright violet - highlights)
- **Background**: `#fdfdfd` (Off-white - main background)
- **Background Card**: `#ffffff` (Pure white - card backgrounds)
- **Foreground**: `#080808` (Near-black - primary text)
- **Border**: `#e7e7ee` (Light purple-gray - borders)

All colors meet WCAG AA accessibility standards.

## Content Lists

### Sensations (24)
tingling, warmth, coolness, tightness, pressure, heaviness, lightness, numbness, aching, pulsing, vibration, tension, relaxation, sharpness, dullness, burning, itching, fluttering, emptiness, fullness, openness, constriction, energy, stillness

### Body Parts (40+)
head, forehead, temples, eyes, ears, nose, cheeks, jaw, mouth, tongue, throat, neck, shoulders, upper back, chest, heart area, ribs, belly, stomach, diaphragm, lower back, hips, pelvis, tailbone, upper arms, elbows, forearms, wrists, hands, fingers, thumbs, thighs, knees, calves, shins, ankles, feet, toes, spine, whole body

### Emotions (30)
calm, peace, contentment, joy, excitement, love, gratitude, curiosity, hope, confidence, sadness, grief, loneliness, disappointment, melancholy, anger, frustration, irritation, rage, fear, anxiety, worry, panic, shame, guilt, embarrassment, confusion, numbness, overwhelm, neutral

## Implementation Status

### ✅ Completed (Weeks 1-2)
1. ✅ Project structure and Expo configuration
2. ✅ NativeWind 4.2.1 setup with Violet Bloom theme
3. ✅ Core UI components (Button, Card, Input, Dropdown, Modal)
4. ✅ Convex backend schema (users, checkIns, userSettings)
5. ✅ Convex backend functions (users.ts, checkIns.ts)
6. ✅ Expo Router navigation configured
7. ✅ Metro bundler compatibility fixes for Node.js v22

### 🚧 In Progress (Weeks 3-4)
- Build check-in modal with 15-second timer
- Implement Convex Auth integration
- Create dashboard screen with stats
- Test on Android via Expo Go

### 📋 Upcoming (Weeks 5+)
- History screen with infinite scroll
- Settings screen (notifications, account)
- Push notification scheduling
- Level 2 unlock celebration
- Subscription/trial system (RevenueCat)
- Offline queue synchronization

### 📚 Documentation
- [PRD.md](PRD.md) - Complete Product Requirements Document
- [CLAUDE.md](CLAUDE.md) - Development guide for Claude/developers
- [QUICKSTART_WINDOWS.md](QUICKSTART_WINDOWS.md) - Windows/Android setup guide

## Troubleshooting

### Metro Bundler Error (Node.js v22)

**Error**: `Package subpath './src/lib/TerminalReporter' is not defined by "exports"`

**Fix**:
```bash
npm install expo@latest @expo/metro-config@latest
```

This updates Expo and Metro packages to versions compatible with Node.js v22.21.0.

---

### React Version Mismatch

**Error**: `Warning: React version mismatch (19.2.0 vs 19.1.0)`

**Fix**:
```bash
npm install react@19.1.0
```

Expo SDK 54 requires React 19.1.0 specifically.

---

### Convex Auth Error

**Error**: `Cannot prompt for input in non-interactive terminals`

**Solution**: You must run `npx convex dev` in your own terminal (not via automated scripts). The command requires interactive authentication.

---

### NativeWind Classes Not Working

**Symptoms**: Styles don't apply, components look unstyled

**Checks**:
1. Verify `tailwind.config.js` content paths include your file
2. Check `metro.config.js` has `withNativeWind` wrapper
3. Restart Metro bundler: kill terminal, run `npm start` again
4. Verify class names match theme (e.g., `bg-primary`, not `bg-violet-500`)

---

### App Won't Load on Expo Go

**Checks**:
1. Is `npm start` running in terminal?
2. Is phone on same Wi-Fi network as computer?
3. Try clearing Metro cache: `npm start -- --clear`

---

## License

MIT

## Support

For questions or issues:
- Check [CLAUDE.md](CLAUDE.md) for development guidance
- Review [PRD.md](PRD.md) for detailed specifications
- See [QUICKSTART_WINDOWS.md](QUICKSTART_WINDOWS.md) for Windows setup
- Search existing issues or create new ones in the project repository
