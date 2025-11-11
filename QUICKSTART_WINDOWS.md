# Quick Start Guide for Windows

This guide will help you get Sense running on Windows in under 5 minutes using Expo Go.

## What You Need

- ✅ Windows PC (you have this!)
- ✅ Node.js installed (you have this!)
- ✅ Android phone with Expo Go app
- ✅ Both devices on the same WiFi network

## Step-by-Step Setup

### 1. Install Expo Go on Your Phone

1. Open **Google Play Store** on your Android phone
2. Search for **"Expo Go"**
3. Install the app
4. Open it (you don't need to create an account)

### 2. Set Up Convex Backend

In your terminal (Command Prompt or PowerShell):

```bash
cd c:\Users\Admin\Desktop\Sense
npx convex dev
```

**What happens**:
- Browser opens asking you to login/signup
- Create a free Convex account
- Create a new project called "sense"
- Convex creates `.env.local` file automatically
- Terminal shows "Convex dev server running"

**Keep this terminal window open!** Don't close it.

### 3. Start the App

Open a **NEW terminal window** (keep Convex running in the first one):

```bash
cd c:\Users\Admin\Desktop\Sense
npm start
```

**What happens**:
- Dev server starts
- QR code appears in terminal
- Opens Metro bundler in browser

### 4. Open App on Your Phone

1. Open **Expo Go** app on your Android phone
2. Tap **"Scan QR code"**
3. Scan the QR code from your terminal (or browser)
4. Wait 10-30 seconds for the app to load
5. **🎉 The Sense app appears on your phone!**

## You're Done!

Now you can:
- Edit code in VS Code
- Save the file
- App automatically reloads on your phone
- See changes instantly!

## Common Issues

### QR Code Won't Scan
- Make sure phone and PC are on same WiFi
- Try opening the Metro bundler in browser and use the "Expo Go" button
- Or manually type the URL shown in terminal into Expo Go

### App Won't Load
- Check both terminal windows are running (Convex + Expo)
- Make sure no firewall is blocking ports 8081 or 19000
- Restart: Press Ctrl+C in Expo terminal, run `npm start` again

### "Convex is not configured"
- Make sure you completed Step 2 (Convex setup)
- Check `.env.local` file exists with `EXPO_PUBLIC_CONVEX_URL`
- Restart Expo dev server

## Development Workflow

1. **Keep 2 terminals open**:
   - Terminal 1: `npx convex dev` (backend)
   - Terminal 2: `npm start` (frontend)

2. **Make changes**:
   - Edit files in VS Code
   - Save
   - App reloads automatically on phone

3. **Hot reload shortcuts**:
   - Shake your phone to open dev menu
   - Press `r` in terminal to reload manually
   - Press `m` to toggle menu

## What Works in Expo Go?

✅ **Works perfectly**:
- All UI components (buttons, cards, inputs)
- Navigation (Expo Router)
- Convex queries and mutations
- Basic animations
- AsyncStorage (offline queue)

⚠️ **Limited/Won't work**:
- Biometric authentication (Face ID, Fingerprint)
- Some advanced notification features
- App icon and splash screen

**To use these features**: You'll need to build a custom development client using Android Studio or EAS Build.

## Next Steps

Once you have the app running:

1. Start building features (check-in modal, dashboard, etc.)
2. Test on your phone as you code
3. When ready for native features, set up Android Studio
4. Build production APK for distribution

## Need Help?

- Expo docs: https://docs.expo.dev/
- Convex docs: https://docs.convex.dev/
- Check the main README.md for full documentation
