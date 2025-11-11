# Claude Development Guide
# Sense - Somatic Mindfulness Mobile App

**Last Updated:** November 12, 2025
**Project Status:** Development Phase (MVP)
**Platform:** React Native + Expo + Convex

---

## Quick Context

Sense is a mobile app for daily somatic mindfulness practice. Users complete check-ins following the framework: **"I am noticing [sensation] in [body part] and experiencing [emotion]."**

### Key Facts
- **Tech Stack:** React Native 0.81.5, Expo SDK 54, Convex backend, NativeWind 4.2.1
- **Design:** Violet Bloom theme (light mode, #7033ff primary color)
- **Platform:** Windows 11 development, Android-first via Expo Go
- **Status:** Core structure complete, ready for feature implementation

---

## Project Architecture

### Technology Decisions

**Frontend:**
- React Native 0.81.5 + TypeScript 5.9.3
- Expo SDK 54.0.23 (managed workflow)
- Expo Router (file-based navigation)
- NativeWind 4.2.1 (Tailwind CSS for React Native)

**Backend:**
- Convex (serverless functions + real-time database)
- Convex Auth planned for authentication
- RevenueCat planned for in-app purchases (Phase 2)

**Development Environment:**
- Windows 11 (no macOS/iOS available)
- Node.js v22.21.0
- Android-first development via Expo Go
- Metro bundler (configured for Node v22 compatibility)

### Why These Choices?

**Expo + React Native:**
- Cross-platform (iOS + Android) from single codebase
- Managed workflow simplifies native module integration
- Expo Go enables instant testing on physical devices
- EAS Build for production deployments

**Convex:**
- Real-time reactivity without polling (instant cross-device sync)
- Serverless simplicity (no Express/PostgreSQL maintenance)
- Type-safe queries/mutations with automatic TypeScript generation
- Built-in offline support with optimistic updates

**NativeWind:**
- Tailwind CSS utility classes for React Native
- Design system consistency via tailwind.config.js
- Faster styling than StyleSheet approach
- Platform-specific styles via Tailwind variants

---

## Design System: Violet Bloom Theme

### Color Palette

```typescript
// Primary Colors
primary: '#7033ff'        // Violet - main brand color
primary-light: '#8f5aff'
primary-dark: '#5a1aff'

// Secondary (Surfaces)
secondary: '#edf0f4'      // Light gray
secondary-light: '#fdfdfd'
secondary-dark: '#e2e6ea'

// Accent
accent: '#e26bff'         // Bright violet
accent-light: '#f1a2ff'
accent-dark: '#d340ff'

// Backgrounds
background: '#fdfdfd'      // Off-white main background
background-card: '#ffffff' // Pure white cards
background-muted: '#f5f5f5' // Subtle gray

// Foreground (Text)
foreground: '#080808'      // Near-black primary text
foreground-muted: '#525252' // Dark gray secondary text
foreground-light: '#a0a0a0' // Medium gray tertiary text

// Borders
border: '#e7e7ee'          // Light purple-gray
border-light: '#f0f0f5'    // Very light border

// Functional
success: '#34D399'         // Gentle green
warning: '#FBBF24'         // Warm amber
danger: '#F87171'          // Soft red
```

### Design Principles
1. **Clean & Minimal:** Light backgrounds, generous whitespace
2. **Calming Violet Accent:** Conveys mindfulness and spirituality
3. **High Contrast Text:** Ensures WCAG AA accessibility
4. **Platform Native Feel:** Uses system fonts (SF Pro on iOS, Roboto on Android)

### Typography
- **Hero:** 32pt bold
- **H1:** 28pt semibold
- **H2:** 22pt semibold
- **Body:** 17pt regular
- **Caption:** 14pt regular

---

## Project Structure

```
Sense/
├── app/                           # Expo Router pages
│   ├── (auth)/                    # Authentication flow
│   │   ├── _layout.tsx            # Auth layout (light gray bg)
│   │   ├── welcome.tsx            # ✅ Welcome screen
│   │   ├── login.tsx              # ❌ TODO: Login screen
│   │   └── signup.tsx             # ❌ TODO: Signup screen
│   ├── (tabs)/                    # Main app tabs
│   │   ├── _layout.tsx            # ❌ TODO: Tab navigator
│   │   ├── index.tsx              # ❌ TODO: Dashboard
│   │   ├── history.tsx            # ❌ TODO: History
│   │   └── settings.tsx           # ❌ TODO: Settings
│   ├── modal/
│   │   └── check-in.tsx           # ❌ TODO: Check-in modal
│   ├── _layout.tsx                # ✅ Root layout (StatusBar, navigation)
│   └── index.tsx                  # ✅ Entry redirect
│
├── components/                    # Reusable UI components
│   ├── Button.tsx                 # ✅ Primary/secondary/destructive variants
│   ├── Card.tsx                   # ✅ White cards with violet/gray borders
│   ├── Input.tsx                  # ✅ Text inputs with validation
│   ├── Dropdown.tsx               # ✅ Native picker with violet highlights
│   └── Modal.tsx                  # ✅ Full-screen modal wrapper
│
├── convex/                        # Convex backend
│   ├── schema.ts                  # ✅ Database schema
│   ├── users.ts                   # ✅ User management queries/mutations
│   ├── checkIns.ts                # ✅ Check-in CRUD with progress tracking
│   ├── convex.json                # ✅ Convex configuration
│   └── tsconfig.json              # ✅ TypeScript config
│
├── lib/                           # Utilities
│   ├── constants.ts               # ✅ Sensations, body parts, emotions, colors
│   ├── dateUtils.ts               # ❌ TODO: Timezone helpers
│   └── notificationUtils.ts       # ❌ TODO: Notification scheduling
│
├── hooks/                         # Custom hooks
│   ├── useAuth.ts                 # ❌ TODO: Authentication hook
│   ├── useCheckIns.ts             # ❌ TODO: Check-in queries
│   └── useProgress.ts             # ❌ TODO: Progress tracking
│
├── assets/                        # Images, fonts (empty for MVP)
│
├── app.json                       # ✅ Expo config (violet theme, Android perms)
├── tailwind.config.js             # ✅ Violet Bloom color system
├── metro.config.js                # ✅ Metro bundler with NativeWind
├── global.css                     # ✅ Tailwind base styles
├── nativewind-env.d.ts            # ✅ TypeScript definitions
├── tsconfig.json                  # ✅ TypeScript configuration
├── package.json                   # ✅ Dependencies
├── README.md                      # ✅ Setup instructions
├── QUICKSTART_WINDOWS.md          # ✅ Windows/Android quick start
├── PRD.md                         # ✅ Product Requirements Document
└── CLAUDE.md                      # This file
```

**Legend:**
- ✅ = Implemented and working
- ❌ = Pending implementation

---

## Convex Backend Schema

### Database Tables

**users:**
```typescript
{
  email: string;
  firstName: string;
  lastName: string;
  timezone: string;              // IANA timezone (e.g., "America/New_York")
  signupDate: number;             // Unix timestamp
  level: number;                  // 1 or 2
  hasActiveSubscription: boolean;
  subscriptionExpiresAt?: number; // Unix timestamp
  accessUntil?: number;           // Unix timestamp (trial + extensions)
  progress: {
    consecutiveDays: number;
    totalCheckins: number;
    todayCheckins: number;
    lastCheckinDate: string;      // ISO date
    lastProgressCalcAt: number;   // Unix timestamp
  };
  redeemedCodes: string[];        // Extension codes (e.g., ["AL1VE"])
}
```

**checkIns:**
```typescript
{
  userId: Id<"users">;
  sensation: string;              // e.g., "tingling"
  bodyPart: string;               // e.g., "shoulders"
  emotion: string;                // e.g., "calm"
  note?: string;                  // Optional (Level 2 only)
  createdAt: number;              // Unix timestamp
  timezone: string;               // User's timezone at check-in time
}
```

**userSettings:**
```typescript
{
  userId: Id<"users">;
  checksPerDay: number;           // 1-5
  spacingMinutes: number;         // 30-480
  notificationsEnabled: boolean;
  notificationSound?: string;     // "gentle", "default", "silent"
  quietHoursStart?: number;       // 22 = 10 PM
  quietHoursEnd?: number;         // 7 = 7 AM
}
```

### Key Backend Functions

**convex/users.ts:**
- `getCurrentUser()` - Get authenticated user
- `createUser(email, firstName, lastName, timezone)` - Create new user
- `getUserProgress(userId)` - Get progress toward Level 2
- `checkLevel2Eligibility(userId)` - Check if user can unlock Level 2
- `updateUser(userId, fields)` - Update user fields

**convex/checkIns.ts:**
- `createCheckIn(sensation, bodyPart, emotion, note?)` - Create check-in + auto-recalculate progress
- `getCheckIns(limit, cursor)` - Paginated check-ins list
- `getCheckInsByDateRange(startDate, endDate)` - Filter by date
- `deleteCheckIn(checkInId)` - Delete check-in

**Progress Calculation Logic:**
Level 2 unlocks when ALL three criteria met:
1. 30 consecutive days with ≥1 check-in per day
2. 60 total check-ins (lifetime)
3. ≥2 check-ins per day for 30 consecutive days

---

## Core Features Overview

### 1. Check-In Flow (PRIORITY - Week 3-4)

**User Journey:**
1. User taps "Check In Now" button on Dashboard
2. Full-screen modal appears with 15-second countdown timer
3. User selects from 3 dropdowns:
   - Sensation (24 options: tingling, warmth, coolness, etc.)
   - Body Part (40+ options: shoulders, chest, jaw, etc.)
   - Emotion (30 options: calm, joy, anxiety, etc.)
4. Submit button triggers:
   - Haptic feedback (vibration)
   - Convex mutation saves check-in
   - Auto-recalculates progress (streak, total, Level 2 eligibility)
   - Success toast appears
   - Modal dismisses

**Level 2 Differences:**
- Dropdowns become text inputs with autocomplete
- Note field becomes enabled (500 character limit)
- Autocomplete suggests user's past entries + original options

**Files to Create:**
- `app/modal/check-in.tsx` - Main modal component
- `hooks/useCheckIns.ts` - Convex query/mutation hooks
- `components/CountdownTimer.tsx` - 15-second circular timer

---

### 2. Authentication (Week 3-4)

**Convex Auth Integration:**
- Email/password signup and login
- Expo SecureStore for token storage
- Biometric authentication (Face ID / fingerprint) via `expo-local-authentication`

**User Flow:**
1. First launch → Onboarding (3 screens) → Signup
2. Returning user → Biometric prompt → Dashboard
3. Failed biometric → Password fallback

**Files to Create:**
- `app/(auth)/login.tsx` - Login screen
- `app/(auth)/signup.tsx` - Signup screen
- `hooks/useAuth.ts` - Auth state management
- `lib/authUtils.ts` - SecureStore helpers

---

### 3. Dashboard (Week 3-4)

**Layout:**
- Welcome message: "Welcome back, [firstName]"
- Level badge: "Level 1" or "Level 2"
- Stats cards:
  - Total Check-Ins (lifetime count)
  - Current Streak (consecutive days, fire icon)
  - Last Practice (relative time: "2 hours ago")
- Level 2 Progress card (Level 1 users only):
  - Progress bar (average of 3 criteria)
  - "Streak 15/30 · Total 25/60 · Days with 2+ 10/30"
- Primary CTA: "Check In Now" button (violet, large)
- Quick links: Settings gear, History list

**Convex Queries:**
- `useQuery(api.users.getCurrentUser)` - User data
- `useQuery(api.users.getUserProgress)` - Progress tracking
- `useQuery(api.checkIns.getCheckIns, { limit: 1 })` - Last check-in

**Files to Create:**
- `app/(tabs)/index.tsx` - Dashboard screen
- `components/StatsCard.tsx` - Stat display component
- `components/ProgressCard.tsx` - Level 2 progress component

---

### 4. History (Week 5-6)

**Features:**
- Reverse chronological list of check-ins
- Filter: All / Today / This Week / This Month
- Swipe-to-delete gesture
- Pull-to-refresh
- Infinite scroll pagination

**Check-In Card Display:**
```
"I am noticing [sensation] in [body part] and experiencing [emotion]."

2 hours ago
[Optional note if present]
```

**Files to Create:**
- `app/(tabs)/history.tsx` - History screen
- `components/CheckInCard.tsx` - Individual check-in display

---

### 5. Settings (Week 5-6)

**Sections:**
- Practice Schedule:
  - Checks per day (1-5, stepper control)
  - Spacing between checks (30-480 minutes, slider)
- Notifications:
  - Enable/disable toggle
  - Notification sound picker
  - Quiet hours (start/end time)
- Account:
  - First name, last name (inline edit)
  - Timezone (dropdown)
  - Email (read-only in MVP)
- Subscription:
  - Trial days remaining
  - "Subscribe Now" button
  - "Redeem Code" input

**Files to Create:**
- `app/(tabs)/settings.tsx` - Settings screen
- `components/SettingsSection.tsx` - Grouped settings component

---

## Content Lists

### Sensations (24 items)
```typescript
const SENSATIONS = [
  'tingling', 'warmth', 'coolness', 'tightness', 'pressure', 'heaviness',
  'lightness', 'numbness', 'aching', 'pulsing', 'vibration', 'tension',
  'relaxation', 'sharpness', 'dullness', 'burning', 'itching', 'fluttering',
  'emptiness', 'fullness', 'openness', 'constriction', 'energy', 'stillness',
] as const;
```

### Body Parts (40+ items)
```typescript
const BODY_PARTS = [
  'head', 'forehead', 'temples', 'eyes', 'ears', 'nose', 'cheeks', 'jaw',
  'mouth', 'tongue', 'throat', 'neck', 'shoulders', 'collarbones',
  'upper back', 'between shoulder blades', 'mid back', 'lower back',
  'chest', 'heart', 'ribs', 'solar plexus', 'belly', 'stomach', 'diaphragm',
  'hips', 'pelvis', 'groin', 'sacrum', 'tailbone', 'glutes',
  'arms', 'upper arm', 'elbow', 'forearm', 'wrist', 'hands', 'palm', 'fingers', 'thumb',
  'legs', 'thigh', 'knee', 'shin', 'calf', 'ankle', 'feet', 'heel', 'sole', 'toes',
  'spine', 'lungs', 'whole body', 'left side', 'right side',
] as const;
```

### Emotions (30 items)
```typescript
const EMOTIONS = [
  'calm', 'peace', 'contentment', 'joy', 'excitement', 'love', 'gratitude',
  'curiosity', 'hope', 'sadness', 'grief', 'loneliness', 'disappointment',
  'anger', 'frustration', 'irritation', 'rage', 'fear', 'anxiety', 'worry',
  'panic', 'shame', 'guilt', 'embarrassment', 'pride', 'envy', 'disgust',
  'confusion', 'numbness', 'overwhelm',
] as const;
```

All defined in: [lib/constants.ts](lib/constants.ts)

---

## Development Workflow

### Initial Setup (One-Time)

```bash
# Clone/navigate to project
cd C:\Users\Admin\Desktop\Sense

# Install dependencies (already done)
npm install

# Start Convex dev server (USER MUST DO THIS)
npx convex dev
# → Follow authentication prompts
# → This deploys backend and generates TypeScript types
```

### Daily Development

```bash
# Terminal 1: Start Expo dev server
npm start

# Terminal 2: Keep Convex dev running
npx convex dev

# On Android device:
# 1. Install Expo Go app from Play Store
# 2. Scan QR code from Terminal 1
# 3. App loads on device
```

### Making Changes

**Frontend Changes:**
1. Edit files in `app/`, `components/`, `lib/`
2. Expo auto-reloads on save
3. View changes instantly on Android device

**Backend Changes:**
1. Edit files in `convex/`
2. Convex auto-deploys on save
3. TypeScript types regenerate automatically
4. Frontend queries update reactively

**Styling Changes:**
1. Edit [tailwind.config.js](tailwind.config.js) for colors
2. Use NativeWind classes in components: `className="bg-primary text-white"`
3. Expo reloads automatically

---

## Known Issues & Fixes

### Metro Bundler Error (Node.js v22)

**Error:**
```
Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: Package subpath './src/lib/TerminalReporter' is not defined by "exports"
```

**Fix:**
```bash
npm install expo@latest @expo/metro-config@latest
```

**Explanation:** Node.js v22.21.0 has stricter module export rules. Updating Expo and Metro packages resolves compatibility.

---

### React Version Mismatch

**Error:**
```
Warning: React version mismatch (19.2.0 vs 19.1.0)
```

**Fix:**
```bash
npm install react@19.1.0
```

**Explanation:** Expo SDK 54 requires React 19.1.0 specifically.

---

### Convex Non-Interactive Terminal

**Error:**
```
Cannot prompt for input in non-interactive terminals
```

**Solution:**
User must run `npx convex dev` in their own terminal (not via Claude). The command requires interactive authentication.

**Status:** Schema and functions created manually, deployment pending user action.

---

## Coding Patterns & Best Practices

### Component Structure

```tsx
// components/ExampleComponent.tsx
import { View, Text } from 'react-native';

interface ExampleProps {
  title: string;
  onPress?: () => void;
}

export default function ExampleComponent({ title, onPress }: ExampleProps) {
  return (
    <View className="bg-background-card p-6 rounded-3xl">
      <Text className="text-foreground text-lg font-semibold">{title}</Text>
    </View>
  );
}
```

**Key Points:**
- TypeScript interfaces for all props
- NativeWind classes for styling (avoid StyleSheet)
- Default exports for Expo Router compatibility
- Semantic color names from tailwind.config.js

---

### Convex Queries

```tsx
// hooks/useCheckIns.ts
import { useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';

export function useCheckIns() {
  // Real-time reactive query
  const checkIns = useQuery(api.checkIns.getCheckIns, { limit: 50 });

  // Returns undefined while loading, then data
  return checkIns;
}

// Usage in component:
function HistoryScreen() {
  const checkIns = useCheckIns();

  if (checkIns === undefined) {
    return <Text>Loading...</Text>;
  }

  return (
    <View>
      {checkIns.map(checkIn => (
        <CheckInCard key={checkIn._id} checkIn={checkIn} />
      ))}
    </View>
  );
}
```

**Key Points:**
- Use `useQuery` for real-time data
- Handle `undefined` loading state
- Queries auto-update when data changes
- No manual refetching needed

---

### Convex Mutations

```tsx
// hooks/useCheckIns.ts
import { useMutation } from 'convex/react';
import { api } from '../convex/_generated/api';
import * as Haptics from 'expo-haptics';

export function useCreateCheckIn() {
  const createCheckIn = useMutation(api.checkIns.createCheckIn);

  return async (sensation: string, bodyPart: string, emotion: string) => {
    try {
      await createCheckIn({ sensation, bodyPart, emotion });

      // Trigger haptic feedback
      await Haptics.notificationAsync(
        Haptics.NotificationFeedbackType.Success
      );

      return { success: true };
    } catch (error) {
      console.error('Failed to create check-in:', error);
      return { success: false, error };
    }
  };
}

// Usage in component:
function CheckInModal() {
  const createCheckIn = useCreateCheckIn();

  const handleSubmit = async () => {
    const result = await createCheckIn(sensation, bodyPart, emotion);
    if (result.success) {
      // Show success toast
      // Close modal
    }
  };
}
```

**Key Points:**
- Use `useMutation` for data modifications
- Add haptic feedback for tactile response
- Handle errors gracefully
- Mutations trigger automatic query updates

---

### NativeWind Styling

```tsx
// Good: Use semantic color names
<View className="bg-primary text-white">

// Better: Combine with variant classes
<View className={`
  bg-background-card rounded-3xl p-6
  ${variant === 'bordered' ? 'border-2 border-primary' : 'border border-border'}
`}>

// Best: Extract to component props
<Card variant="bordered">
```

**Tailwind Classes Reference:**
- Colors: `bg-primary`, `text-foreground`, `border-border`
- Spacing: `p-6` (padding), `m-4` (margin), `gap-3` (gap)
- Layout: `flex-1`, `flex-row`, `justify-center`, `items-center`
- Border: `rounded-2xl`, `border-2`, `border-primary`
- Shadow: (use inline `style` prop for platform-specific shadows)

---

## Next Steps (Week 3-4 Priorities)

### 1. Run Convex Dev Server
**Owner:** User
**Action:** Open new terminal, run `npx convex dev`, authenticate
**Outcome:** Backend deployed, TypeScript types generated

### 2. Build Check-In Modal
**Owner:** Claude
**Files:**
- `app/modal/check-in.tsx` - Main modal
- `components/CountdownTimer.tsx` - 15-second timer
- `hooks/useCheckIns.ts` - Convex integration

**Acceptance Criteria:**
- Full-screen modal with slide-up animation
- 15-second countdown before close enabled
- 3 Dropdown components (sensation, body part, emotion)
- Submit creates check-in in Convex
- Haptic feedback on success
- Success toast appears
- Modal auto-dismisses

### 3. Build Authentication Flow
**Owner:** Claude
**Files:**
- `app/(auth)/login.tsx` - Login screen
- `app/(auth)/signup.tsx` - Signup screen
- `hooks/useAuth.ts` - Auth hook
- `lib/authUtils.ts` - SecureStore helpers

**Acceptance Criteria:**
- Email/password signup
- Email/password login
- Biometric authentication toggle
- SecureStore token persistence
- Auto-login on app restart (if biometric enabled)

### 4. Build Dashboard Screen
**Owner:** Claude
**Files:**
- `app/(tabs)/index.tsx` - Dashboard
- `app/(tabs)/_layout.tsx` - Tab navigator
- `components/StatsCard.tsx` - Stats display
- `components/ProgressCard.tsx` - Level 2 progress

**Acceptance Criteria:**
- Welcome message with user's first name
- Level badge (1 or 2)
- 3 stats cards (total, streak, last practice)
- Level 2 progress card (Level 1 only)
- "Check In Now" button opens modal
- Real-time updates via Convex

### 5. Test on Android Device
**Owner:** User
**Actions:**
1. Run `npm start` in terminal
2. Scan QR code with Expo Go on Android
3. Test all screens and interactions
4. Verify Violet Bloom theme renders correctly
5. Report any bugs or visual issues

---

## Testing Checklist

### Visual Design
- [ ] Violet theme (#7033ff) applied throughout
- [ ] White cards with subtle shadows
- [ ] Text contrast meets WCAG AA (foreground #080808 on background #fdfdfd)
- [ ] Buttons have active states
- [ ] Rounded corners on all components (rounded-2xl, rounded-3xl)

### Functionality
- [ ] Check-in modal opens from Dashboard
- [ ] 15-second timer prevents premature close
- [ ] All 3 dropdowns required for submission
- [ ] Haptic feedback on submit
- [ ] Check-in appears in history immediately
- [ ] Streak updates after check-in
- [ ] Level 2 progress recalculates

### Performance
- [ ] App launches in <2 seconds
- [ ] Dropdowns open instantly
- [ ] No lag when submitting check-in
- [ ] Smooth animations (no jank)

---

## Troubleshooting

### App Won't Load on Expo Go

**Symptoms:** QR code scans but app crashes or shows error

**Checks:**
1. Is `npm start` running in terminal?
2. Is phone on same Wi-Fi network as computer?
3. Does terminal show "Metro bundler started"?
4. Try clearing Metro cache: `npm start -- --clear`

---

### Convex Queries Return Undefined

**Symptoms:** `useQuery` always returns `undefined`

**Checks:**
1. Is `npx convex dev` running?
2. Check terminal for Convex deployment errors
3. Verify `convex/_generated/api.ts` exists
4. Check Convex Dashboard (dashboard.convex.dev) for data

---

### NativeWind Classes Not Working

**Symptoms:** Styles don't apply, components look unstyled

**Checks:**
1. Verify `tailwind.config.js` content paths include your file
2. Check `metro.config.js` has `withNativeWind` wrapper
3. Restart Metro bundler: kill terminal, run `npm start` again
4. Verify class names match theme (e.g., `bg-primary`, not `bg-violet-500`)

---

### TypeScript Errors in Convex Imports

**Symptoms:** `Cannot find module 'convex/_generated/api'`

**Fix:**
1. Ensure `npx convex dev` is running
2. Wait for "Generated TypeScript code" message in terminal
3. Restart TypeScript server in VS Code: Cmd/Ctrl + Shift + P → "Restart TS Server"

---

## Resources

### Documentation
- [Expo Docs](https://docs.expo.dev/) - Official Expo documentation
- [Convex Docs](https://docs.convex.dev/) - Convex backend guide
- [NativeWind Docs](https://www.nativewind.dev/) - Tailwind for React Native
- [React Native Docs](https://reactnative.dev/) - React Native API reference

### Project Files
- [PRD.md](PRD.md) - Full Product Requirements Document
- [README.md](README.md) - Setup instructions
- [QUICKSTART_WINDOWS.md](QUICKSTART_WINDOWS.md) - Windows/Android quick start

### Convex Dashboard
- URL: https://dashboard.convex.dev/
- View database tables, query logs, function deployments
- Test queries/mutations directly in browser

### Design Reference
- Color palette: [tailwind.config.js](tailwind.config.js)
- Component examples: [components/](components/)
- Screen layouts: [app/](app/)

---

## Common Commands

```bash
# Start development
npm start                    # Start Expo dev server
npx convex dev              # Start Convex backend (separate terminal)

# Clear caches
npm start -- --clear        # Clear Metro bundler cache
npx convex dev --clear      # Clear Convex cache

# Install dependencies
npm install                 # Install all packages
npm install <package>       # Install specific package

# TypeScript
npx tsc --noEmit            # Check TypeScript errors
npx tsc                     # Build TypeScript

# Linting
npx eslint .                # Run ESLint

# Production build (future)
eas build --platform android  # Build APK/AAB for Android
eas build --platform ios      # Build IPA for iOS (requires macOS)
```

---

## Component Patterns

### Using Built-In Components

```tsx
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import Dropdown from '../components/Dropdown';

function ExampleScreen() {
  const [value, setValue] = useState('');
  const [selected, setSelected] = useState('');

  return (
    <Card variant="bordered">
      <Input
        label="First Name"
        value={value}
        onChangeText={setValue}
        placeholder="Enter your name"
      />

      <Dropdown
        label="Sensation"
        value={selected}
        onSelect={setSelected}
        options={SENSATIONS}
        placeholder="Select a sensation"
      />

      <Button
        title="Submit"
        variant="primary"
        size="large"
        onPress={() => console.log('Submitted!')}
      />
    </Card>
  );
}
```

---

## Contact & Support

### For Development Questions
- Check [PRD.md](PRD.md) first
- Review this CLAUDE.md file
- Search Expo/Convex/NativeWind docs
- Ask Claude for implementation guidance

### For Project Context
This file (CLAUDE.md) contains everything needed to continue development:
- Current architecture and tech stack
- Design system (Violet Bloom theme)
- Project structure and file organization
- Code patterns and best practices
- Known issues and solutions
- Next steps and priorities

---

**Last Updated:** November 12, 2025
**Next Review:** After completing Week 3-4 milestones (Check-In Modal, Auth, Dashboard)
