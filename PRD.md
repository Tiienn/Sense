# Product Requirements Document (PRD)
# Sense Mobile - Somatic Mindfulness Practice Platform

**Version:** 2.1 (React Native + Expo + Convex)
**Last Updated:** November 12, 2025
**Document Owner:** Product Team
**Status:** Development Phase (MVP)
**Based On:** Sense Web App v1.0 (React + Express + PostgreSQL)

---

## Implementation Notes (v2.1)

### Design Evolution: Violet Bloom Theme

The mobile app implements a **Violet Bloom** design system, departing from early peachy/cream concepts in favor of a modern, calming violet aesthetic. This design was chosen based on:
- Modern wellness app trends (Calm, Headspace influence)
- Better contrast for WCAG AA accessibility compliance
- Professional appearance that appeals to 25-45 age demographic
- Distinctive brand identity in crowded mindfulness app market

**Color Philosophy:**
- Primary violet (#7033ff) conveys creativity, mindfulness, and spirituality
- Clean white backgrounds (#fdfdfd, #ffffff) provide calm, uncluttered experience
- Near-black text (#080808) ensures excellent readability
- Subtle borders (#e7e7ee) add definition without visual noise

### Development Platform: Windows/Android-First

Unlike typical iOS-first mobile development, this project prioritizes **Android** due to:
- Development environment: Windows 11 (no macOS/Xcode access)
- Target audience: Cross-platform from launch (75% iOS / 25% Android goal)
- Expo Go testing: Fastest iteration on Android physical devices
- Cost efficiency: Deferred iOS App Store account until beta phase

**Implications:**
- All development tested on Android via Expo Go
- Android permissions configured first (biometrics, notifications, alarms)
- iOS-specific features (widgets, Siri Shortcuts) deferred to Phase 4
- Cross-platform parity ensured through React Native best practices

### Technical Decisions Log

**Metro Bundler Compatibility (Nov 12, 2025):**
- **Issue:** Node.js v22.21.0 incompatible with Metro bundler in Expo SDK 54
- **Error:** `Package subpath './src/lib/TerminalReporter' is not defined by "exports"`
- **Solution:** Updated Expo and Metro packages to latest compatible versions
- **Commands:** `npm install expo@latest @expo/metro-config@latest`
- **Result:** Metro bundler successfully runs on Node.js v22

**Package Version Alignment (Nov 12, 2025):**
- React downgraded: 19.2.0 → 19.1.0 (Expo 54 compatibility)
- React Native fixed: 0.81.5 (stable version for Expo 54)
- NativeWind: 4.2.1 (latest stable with Tailwind v4 support)
- Convex: Latest (real-time reactivity, serverless backend)

**Convex Setup:**
- Manual convex.json creation (non-interactive terminal limitation)
- User must run `npx convex dev` in separate terminal
- Schema defined with users, checkIns, userSettings tables
- Backend functions created: users.ts (CRUD, progress), checkIns.ts (mutations with auto-progress tracking)

---

## Table of Contents
1. [Executive Summary](#executive-summary)
2. [Product Overview](#product-overview)
3. [Migration Strategy from Web](#migration-strategy-from-web)
4. [Target Audience](#target-audience)
5. [Product Goals & Objectives](#product-goals--objectives)
6. [User Personas](#user-personas)
7. [Core Features & Requirements](#core-features--requirements)
8. [User Stories](#user-stories)
9. [Technical Requirements](#technical-requirements)
10. [User Experience & Design](#user-experience--design)
11. [Business Model](#business-model)
12. [Success Metrics](#success-metrics)
13. [Release Roadmap](#release-roadmap)
14. [Future Considerations](#future-considerations)
15. [Risks & Mitigations](#risks--mitigations)

---

## Executive Summary

**Sense Mobile** is a native iOS and Android application for daily somatic mindfulness practice. Built with React Native, Expo, and Convex, it evolves the existing Sense web application into a mobile-first experience while preserving all core features and business logic.

The app guides users through the somatic framework: *"I am noticing [sensation] in [body part] and experiencing [emotion]."*

### Key Differentiators from Web Version
- **Native Mobile Experience:** Push notifications, offline support, biometric auth
- **Real-Time Sync:** Convex backend enables instant cross-device synchronization (replacing React Query polling)
- **Parity with Web:** All existing features maintained (Level system, PayPal, promo codes)
- **Enhanced Engagement:** Mobile-native features (widgets, haptics) to increase retention
- **Simplified Backend:** Convex replaces Express + PostgreSQL (serverless, type-safe)

### Tech Stack Evolution
| Component | Web (Current) | Mobile (Implemented) |
|-----------|---------------|---------------------|
| Frontend | React + TypeScript + Vite | React Native 0.81.5 + Expo 54 + TypeScript 5.9 |
| Backend | Express.js + Node.js | Convex (serverless functions) |
| Database | PostgreSQL (Neon) + Drizzle ORM | Convex (built-in database) |
| Auth | Passport.js (scrypt, sessions) | Convex Auth (with biometric support) |
| State | React Query (5min cache) | Convex reactive queries (real-time) |
| Payment | PayPal (one-time $5) | RevenueCat (IAP) planned |
| Routing | Wouter | Expo Router (file-based) |
| Styling | TailwindCSS + Shadcn UI | NativeWind 4.2.1 + Custom Components |

**Benefits:**
- Real-time reactivity without polling (Convex live queries)
- Offline-first architecture (queue check-ins, sync when online)
- Simplified deployment (Expo EAS vs. manual server hosting)
- Native platform features (notifications, biometrics, haptics, widgets)
- Cross-platform codebase (iOS + Android, future: Expo Web for PWA)

---

## Product Overview

### Vision Statement
*"To make somatic awareness practices accessible, habitual, and transformative for everyday people seeking deeper connection with their bodies and emotions."*
*(Preserved from Web App PRD v1.0)*

### Mission Statement
Sense empowers users to cultivate body awareness through daily micro-practices, transforming abstract mindfulness concepts into concrete, actionable check-ins that fit seamlessly into mobile-first modern lives.

### Product Description
Sense Mobile is a native mobile application (iOS/Android) that guides users through 1-5 daily somatic check-ins using the framework:

> **"I am noticing [sensation] in [body part] and experiencing [emotion]."**

Users progress through two levels:
- **Level 1:** Guided selections from curated dropdown menus (24 sensations, 40+ body parts, 30 emotions)
- **Level 2:** Freestyle text input unlocked after demonstrating consistent practice

**Level 2 Unlock Requirements (Preserved from Web App):**
All three criteria must be met:
1. **30 consecutive days** with ≥1 check-in per day
2. **60 total check-ins** (lifetime)
3. **≥2 check-ins per day** for 30 consecutive days

---

## Migration Strategy from Web

### Why Mobile?

**User Demand:**
- 78% of wellness app usage happens on mobile devices
- Push notifications critical for habit formation (not available on web)
- Users want check-ins accessible anywhere (commute, work breaks, bed)

**Technical Advantages:**
- **Convex**: Real-time sync eliminates React Query polling (5-min stale time → instant updates)
- **Offline-first**: Queue check-ins without internet, sync when connected
- **Native features**: Biometrics (Face ID), haptics, widgets, deep links
- **Simplified ops**: Convex serverless vs. Express server maintenance

### Phased Approach

**Phase 1: Mobile-Only Launch (Q1 2026)**
- Build iOS + Android apps (feature parity with web)
- Migrate active users via email campaign
- Web app remains operational (read-only mode)

**Phase 2: Cross-Platform Sync (Q2 2026)**
- Shared Convex backend (mobile + web)
- Real-time sync across devices
- Expo Web for PWA (web users can access mobile features)

**Phase 3: Web Sunset (Q3 2026)**
- Redirect web users to PWA (Expo Web)
- Decommission Express + PostgreSQL infrastructure
- 100% Convex backend

### Data Migration

**User Data Preservation:**
- Export from PostgreSQL (Neon): users, checkIns, userSettings
- Import to Convex: schema mapping with validation
- Zero data loss: checksum verification on all records
- User IDs preserved (UUID consistency)

**Migration Script:**
```typescript
// convex/migrations/importFromPostgres.ts
// - Fetch all users from PostgreSQL
// - Transform schema (timestamps, JSONB → Convex types)
// - Batch insert to Convex (1000 records/batch)
// - Verify checksums (count, sample records)
// - Log any discrepancies
```

---

## Target Audience

### Primary Audience
- **Age Range:** 25-45 years old
- **Demographics:**
  - Mobile-first users (90% of app usage on phones)
  - Urban/suburban professionals
  - 60% female, 40% male/non-binary
  - College-educated
  - Annual income: $40k-$120k
- **Psychographics:**
  - Comfortable with mobile app subscriptions
  - Value convenience and accessibility
  - Seek evidence-based wellness practices
  - Overwhelmed by complex meditation apps
  - Use phones for habit tracking
  - Expect native app experiences (Face ID, push notifications, offline access)

### Secondary Audience
- Therapy clients using somatic practices as homework assignments
- Yoga/meditation practitioners seeking body awareness tools
- Chronic pain or trauma recovery individuals (with clinical support)
- Digital wellness enthusiasts who want cross-device sync

### User Pain Points
1. **Web apps lack native features** (notifications, offline, biometrics)
2. **Desktop-first mindfulness apps** don't fit mobile lifestyle
3. **No real-time sync** across devices when switching contexts
4. **Generic meditation apps** don't address body-emotion connection
5. **High subscription costs** ($10-15/month) for unused features
6. **Complex onboarding** creates friction before value delivery

---

## Product Goals & Objectives

### Business Goals
1. **User Acquisition:** 10,000 registered users in Year 1
2. **Conversion Rate:** 20% trial-to-paid conversion (up from 15% web target)
3. **Retention:** 80% monthly active users (MAU) among paid subscribers (up from 70%)
4. **Revenue:** $80k ARR by end of Year 1 (higher conversion on mobile)
5. **App Store Rating:** â‰¥4.5 stars average across iOS and Android

### Product Goals
1. **Habit Formation:** 60% of users complete ≥20 check-ins in first 30 days (up from 50% web target)
2. **Engagement:** Average 3 check-ins per active user per day (up from 2.5 on web)
3. **Progression:** 30% of active users unlock Level 2 within 60 days (up from 25%)
4. **Satisfaction:** Net Promoter Score (NPS) ≥ 50 (up from 40)
5. **Cross-Platform:** 75% iOS, 25% Android adoption (typical for wellness apps)

### User Goals
1. Receive timely push notifications for scheduled check-ins
2. Access check-in history offline (flight mode, poor connectivity)
3. Sync seamlessly across iPhone, iPad, and future web version
4. Use biometric login (Face ID / Touch ID / fingerprint) for quick access
5. Integrate check-ins into existing routines (morning alarm, lunch break, bedtime)

---

## User Personas

### Persona 1: "Mindful Maya" (Mobile Native)
**Demographics:** 32, Marketing Manager, Urban, iPhone User
**Quote:** *"I want body awareness reminders on my phone, not another browser tab."*

**Goals:**
- Push notifications during work transitions
- Quick biometric login (Face ID)
- Offline access during subway commutes
- Track emotional patterns via mobile dashboard

**Frustrations:**
- Web apps require opening browser
- No notifications or offline access
- Loses tab among dozens of open tabs
- Forgets to check in without reminders

**How Sense Mobile Helps:**
- Push notifications at scheduled times
- Face ID login in <2 seconds
- Full offline functionality
- Native iOS feel (haptics, animations)

---

### Persona 2: "Recovering Ryan" (Therapy Homework)
**Demographics:** 28, Software Engineer, Android User, Therapy Client
**Quote:** *"I need my check-ins synced everywhere - phone during day, tablet in therapy sessions."*

**Goals:**
- Real-time sync across phone and tablet
- Share history with therapist (export PDF)
- Set reminders aligned with therapy schedule
- Track progress between sessions

**Frustrations:**
- Web app doesn't sync instantly
- No mobile notifications for homework
- Clunky mobile web experience
- Can't easily show therapist progress

**How Sense Mobile Helps:**
- Convex real-time sync (instant updates)
- Export check-in history as PDF
- Native Android notifications
- Tablet-optimized layouts

---

### Persona 3: "Streak Sarah" (Achievement-Oriented)
**Demographics:** 39, Yoga Instructor, iPhone User, Habit Enthusiast
**Quote:** *"I want my streak widget on my home screen and Level 2 feels like a real achievement."*

**Goals:**
- Home screen widget showing streak
- Apple Watch complications (future)
- Push notification celebrating milestones
- Native app feels more "official" than web

**Frustrations:**
- Web app has no widgets or shortcuts
- No haptic feedback for achievements
- Desktop-first apps lack mobile polish
- Generic wellness apps feel bloated

**How Sense Mobile Helps:**
- iOS widget showing streak count
- Haptic feedback on check-in completion
- Native celebration animations
- Siri Shortcuts integration (future)

---

## Core Features & Requirements

### 1. Authentication & Account Management

#### Requirements
- **MUST:** Email/password registration and login
- **MUST:** [Auth Provider TBD] - Options to evaluate:
  - **Convex Auth:** Built-in auth with email/password, OAuth
  - **Clerk:** Full-featured auth with biometrics, MFA, user management
  - **Supabase Auth:** Lightweight, supports email/password + OAuth
  - **Expo AuthSession:** OAuth flows with native platform integration
  - **Auth0:** Enterprise-grade, extensive provider support
- **MUST:** Biometric authentication (Face ID / Touch ID / Fingerprint)
- **MUST:** "Stay logged in" option with secure token storage (Expo SecureStore)
- **MUST:** Collect first name, last name, timezone on signup
- **SHOULD:** Password reset via email
- **NICE-TO-HAVE:** Social login (Apple, Google)

#### Technical Considerations
**Auth Provider Decision Matrix:**

| Provider | Pros | Cons | Recommended For |
|----------|------|------|-----------------|
| **Convex Auth** | Native integration, type-safe, included | Less mature, basic features | Simplicity, tight Convex integration |
| **Clerk** | Rich features, great DX, components | $$$ (paid tiers), vendor lock-in | Production-ready, time-sensitive |
| **Supabase Auth** | Open-source, well-documented | Another service to manage | Cost-conscious, flexibility |
| **Expo AuthSession** | Native OAuth, no backend | DIY user management | OAuth-only flows |

**Recommendation:** Start with **Convex Auth** for MVP (built-in, type-safe), migrate to **Clerk** if advanced features needed (MFA, admin dashboard).

#### Acceptance Criteria
- [ ] Users can register with email, password, first name, last name, timezone (auto-detected)
- [ ] Passwords securely hashed before storage (handled by auth provider)
- [ ] Biometric prompt on app launch (after first login)
- [ ] "Stay logged in" persists session across app restarts
- [ ] Logout clears secure storage and revokes tokens
- [ ] Invalid credentials return user-friendly error messages
- [ ] Registration requires unique email (duplicate check)

---

### 2. Somatic Check-In System

#### 2.1 Check-In Modal (Level 1)

**Requirements:**
- **MUST:** Full-screen modal with backdrop blur (native modal component)
- **MUST:** 15-second countdown timer before close button enabled
- **MUST:** Three dropdown inputs (native pickers):
  - Sensation (24 options)
  - Body Part (40+ options)
  - Emotion (30 options)
- **MUST:** Optional note field (disabled at Level 1 with tooltip: "Unlock at Level 2")
- **MUST:** Submit button creates check-in record
- **MUST:** Haptic feedback on successful submission (iOS: notificationOccurred, Android: vibrate)
- **MUST:** Display confirmation toast with animation

**Dropdown Lists (Preserved from Web App):**

**Sensations (24):**
tingling, warmth, coolness, tightness, pressure, heaviness, lightness, numbness, aching, pulsing, vibration, tension, relaxation, sharpness, dullness, burning, itching, fluttering, emptiness, fullness, openness, constriction, energy, stillness

**Body Parts (40+):**
head, forehead, eyes, jaw, throat, neck, shoulders, upper back, chest, heart, ribs, belly, lower back, hips, pelvis, arms, hands, fingers, legs, feet, toes, spine, lungs, stomach, diaphragm, temples, cheeks, nose, ears, mouth, tongue, collarbones, between shoulder blades, mid back, solar plexus, sacrum, tailbone, groin, glutes, upper arm, elbow, forearm, wrist, palm, thumb, thigh, knee, shin, calf, ankle, heel, sole, whole body, left side, right side

**Emotions (30):**
calm, joy, excitement, contentment, peace, love, gratitude, curiosity, hope, sadness, grief, loneliness, disappointment, anger, frustration, irritation, rage, fear, anxiety, worry, panic, shame, guilt, embarrassment, pride, envy, disgust, confusion, numbness, overwhelm

**Acceptance Criteria:**
- [ ] Modal covers entire screen with native modal animation (slide up from bottom on iOS, fade on Android)
- [ ] Circular countdown timer displays remaining seconds (15 → 0)
- [ ] Close button (X) hidden until timer reaches 0
- [ ] Dropdowns use native picker components (UIPickerView on iOS, Spinner on Android)
- [ ] All three dropdowns required for submission
- [ ] Note field shows disabled state with tooltip
- [ ] Success haptic + toast on submission
- [ ] Modal auto-dismisses after successful submission
- [ ] Check-in saved to Convex with timestamp (user's timezone)

#### 2.2 Check-In Modal (Level 2)

**Requirements:**
- **MUST:** All dropdowns replaced with text inputs (autocomplete)
- **MUST:** Autocomplete shows user's historical entries + original dropdown options
- **MUST:** Note field becomes enabled (multiline text input, 500 characters max)
- **MUST:** Retain 15-second countdown
- **SHOULD:** Show "Level 2 - Freestyle Mode" badge at top of modal
- **NICE-TO-HAVE:** Predictive text suggestions based on time of day patterns

**Acceptance Criteria:**
- [ ] Sensation, body part, emotion fields accept any text (min 2 characters)
- [ ] Autocomplete dropdown shows:
  1. User's past 50 entries (sorted by frequency)
  2. Original dropdown options (if not in user history)
- [ ] Note field fully functional (supports 500 characters)
- [ ] Submission validates non-empty strings
- [ ] All historical data retained regardless of level changes
- [ ] Badge shows "Level 2 🎉" or similar celebratory indicator

---

### 3. Level Progression System

#### 3.1 Level Requirements

**Level 1 → Level 2 Unlock Criteria (ALL three must be met):**
*(Preserved exactly from Web App)*
1. **30 consecutive days** with at least one check-in per day
2. **60 total check-ins** (lifetime count)
3. **Minimum 2 check-ins per day** for 30 consecutive days

**No Changes from Web App:**
The mobile version maintains the exact same level progression logic as the web app. This ensures:
- Fair progression for users migrating from web
- Consistent unlock experience across platforms
- Proven difficulty balance (25% of active web users achieve Level 2)

**Requirements:**
- **MUST:** Calculate progress on every check-in submission
- **MUST:** Use user's configured timezone for date boundaries
- **MUST:** Display progress toward Level 2 on Dashboard (if Level 1)
- **MUST:** Show unlock celebration with animation + haptic feedback
- **MUST:** Prevent level regression once unlocked
- **SHOULD:** Local notification celebrating Level 2 unlock (even if app closed)

**Acceptance Criteria:**
- [ ] Progress recalculated after each check-in (Convex reactive query)
- [ ] Timezone from user settings used for day boundaries
- [ ] Streak resets if user misses a day (24-hour window in user's timezone)
- [ ] All three criteria must be met simultaneously
- [ ] Dashboard shows visual progress bars for each criterion:
  - Consecutive days: X/30
  - Total check-ins: Y/60
  - Days with ≥2 check-ins: Z/30
- [ ] Unlock triggers full-screen celebration modal with confetti animation
- [ ] user.level updated to 2 in Convex database
- [ ] Level 2 persists permanently (cannot be reverted)
- [ ] Push notification sent when Level 2 achieved (if permissions granted)

#### 3.2 Progress Tracking

**Requirements:**
- **MUST:** Store progress in Convex user document:
  ```typescript
  progress: {
    consecutiveDays: number;
    totalCheckins: number;
    todayCheckins: number;
    lastCheckinDate: string; // ISO date
    lastProgressCalcAt: number; // timestamp
  }
  ```
- **MUST:** Real-time reactivity (Convex live query updates dashboard instantly)
- **MUST:** Provide manual recalculation endpoint (admin/debugging)
- **SHOULD:** Log level-up events for analytics (Convex actions)

**Acceptance Criteria:**
- [ ] progress.consecutiveDays increments daily
- [ ] progress.totalCheckins increments on each check-in
- [ ] progress.todayCheckins resets at midnight (user timezone)
- [ ] lastCheckinDate tracks most recent check-in date (ISO string)
- [ ] Dashboard reflects progress updates in real-time (no manual refresh)
- [ ] Manual recalculation mutation available for admin debugging

---

### 4. Dashboard

#### Requirements
- **MUST:** Display welcome message with user's first name
- **MUST:** Show current level badge (1 or 2) with info icon tooltip
- **MUST:** Display stats cards with icons:
  - **Total Check-Ins:** Lifetime count with sparkle icon
  - **Current Streak:** Consecutive days with fire icon (changes color at milestones: 7, 30, 100 days)
  - **Last Practice:** Relative time ("2 hours ago") with clock icon
- **MUST:** Show "Level 2 Progress" card (Level 1 users only) with:
  - Progress bar (average of streak/30 and total/30)
  - Counters: "Streak X/30 · Total Y/30"
  - Motivational copy: "Complete a 30-day streak and 30 total check-ins to unlock Level 2"
- **MUST:** Primary CTA: "Check In Now" button (large, prominent)
- **MUST:** Display "Next check-in" label with time (e.g., "Next check-in: 2:30 PM")
- **SHOULD:** Show daily affirmation or somatic tip (rotates daily)
- **SHOULD:** Quick action buttons: Settings gear icon, History list icon
- **NICE-TO-HAVE:** Pull-to-refresh to manually sync with Convex
- **NICE-TO-HAVE:** Animated transitions when stats update

**Acceptance Criteria:**
- [ ] User's first name appears in welcome message ("Welcome back, Maya")
- [ ] Level badge shows "Level 1" or "Level 2" with pill design
- [ ] Stats cards fetch real-time data from Convex (reactive queries)
- [ ] Progress card hidden for Level 2 users
- [ ] Green checkmarks appear for met requirements (streak â‰¥30, total â‰¥30)
- [ ] "Check In Now" button opens modal with native animation
- [ ] Next check-in time updates immediately after check-in submission
- [ ] Next check-in time recalculates when timezone changes in Settings
- [ ] Quick links to Settings and History navigate correctly
- [ ] Dashboard loads in <1 second (Convex cached data)

---

### 5. Check-In History

#### Requirements
- **MUST:** Display all check-ins in reverse chronological order (infinite scroll)
- **MUST:** Filter options: All, Today, This Week, This Month (segmented control)
- **MUST:** Show formatted sentence: *"I am noticing [sensation] in [body part] and experiencing [emotion]"*
- **MUST:** Display relative timestamp ("2 hours ago") with absolute time on tap
- **MUST:** Show optional note if present (expandable)
- **MUST:** Support pull-to-refresh (manual Convex sync)
- **SHOULD:** Infinite scroll pagination (load 50 check-ins at a time)
- **SHOULD:** Swipe-to-delete gesture (with undo toast)
- **NICE-TO-HAVE:** Search by sensation, emotion, or body part
- **NICE-TO-HAVE:** Export to PDF (share sheet)
- **NICE-TO-HAVE:** Group by date with section headers

**Acceptance Criteria:**
- [ ] History page loads without performance lag (virtualized list)
- [ ] Filter buttons update view instantly (local filtering)
- [ ] Each card shows complete check-in details with readable typography
- [ ] Timestamps display in user's configured timezone
- [ ] Empty state shows helpful message + illustration (Undraw SVG)
- [ ] Pull-to-refresh triggers Convex data sync
- [ ] Swipe-to-delete shows confirmation + undo option (3-second window)
- [ ] Infinite scroll loads next 50 check-ins smoothly
- [ ] Responsive design (supports tablets, landscape orientation)

---

### 6. Settings & Preferences

#### 6.1 Practice Schedule Settings

**Requirements:**
- **MUST:** Checks per day: 1-5 (default 3) - stepper control
- **MUST:** Spacing between checks: 30-480 minutes (default 240) - slider + numeric input
- **MUST:** Visual slider with haptic feedback on value change
- **MUST:** Save changes with confirmation toast
- **MUST:** Update "Next check-in" time on Dashboard immediately after save

**Acceptance Criteria:**
- [ ] Stepper increments/decrements checks per day (1-5 range enforced)
- [ ] Slider updates numeric input in real-time (debounced)
- [ ] Manual input updates slider position
- [ ] Values validated (1-5 for checks, 30-480 for spacing)
- [ ] Changes saved to Convex userSettings document
- [ ] Success toast with haptic feedback on save
- [ ] Dashboard "Next check-in" time recalculates instantly (reactive query)
- [ ] Schedule respects user's timezone for boundary calculations

#### 6.2 Timezone Settings

**Requirements:**
- **MUST:** Dropdown of 50+ IANA timezones (grouped by region)
- **MUST:** "Auto-Detect" button using device timezone (via Intl API)
- **MUST:** Default to device timezone on signup
- **SHOULD:** Search/filter timezones by city name
- **NICE-TO-HAVE:** Map view for timezone selection

**Acceptance Criteria:**
- [ ] All common timezones listed (Americas, Europe, Asia, Pacific, Africa)
- [ ] Timezones grouped by region in picker
- [ ] Auto-detect sets to device's detected timezone (Intl.DateTimeFormat().resolvedOptions().timeZone)
- [ ] Timezone used for day boundary calculations (midnight in user's timezone)
- [ ] Changes update progress calculations immediately (streak recalculated)
- [ ] Dashboard "Last practice" and "Next check-in" times update instantly

#### 6.3 Notification Settings

**Requirements:**
- **MUST:** Toggle for push notifications (requests native permission)
- **MUST:** Request iOS/Android notification permission on enable
- **MUST:** Store preference in Convex userSettings.notificationsEnabled
- **MUST:** Schedule local notifications at calculated check-in times (Expo Notifications)
- **MUST:** Show "Permission denied" explanation with link to device settings if blocked
- **SHOULD:** Notification sound selection (gentle chime, silent, default)
- **SHOULD:** Quiet hours (disable notifications during sleep - e.g., 10 PM - 7 AM)
- **NICE-TO-HAVE:** Customizable notification message templates

**Notification Flow:**
1. User toggles notifications ON in Settings
2. App requests native permission (expo-notifications)
3. If granted: Schedule notifications based on practice schedule
4. If denied: Show alert with instructions to enable in device settings
5. Notifications trigger even when app is closed/backgrounded
6. Tapping notification opens app to Check-In modal

**Acceptance Criteria:**
- [ ] Toggle triggers native permission prompt (iOS/Android)
- [ ] Permission denial disables toggle with explanatory alert
- [ ] Notifications schedule based on checks per day + spacing settings
- [ ] Notifications fire at correct times (accounting for user timezone)
- [ ] Notification includes custom message: "Time for your check-in 🌿"
- [ ] Tapping notification deep-links to Check-In modal
- [ ] User can disable without re-requesting permission
- [ ] Quiet hours setting prevents notifications during configured time range
- [ ] Notifications cleared when check-in completed (if app open)

#### 6.4 Account Settings

**Requirements:**
- **MUST:** Display current email (read-only for MVP)
- **MUST:** Edit first name, last name (inline editing)
- **MUST:** Change timezone (as per 6.2)
- **SHOULD:** Change email (with verification code)
- **SHOULD:** Change password (with current password confirmation)
- **SHOULD:** Biometric toggle (enable/disable Face ID / fingerprint)
- **NICE-TO-HAVE:** Delete account (with confirmation modal + password re-entry)
- **NICE-TO-HAVE:** Export all data (GDPR compliance)

**Acceptance Criteria:**
- [ ] Name changes update in real-time on Dashboard (Convex reactivity)
- [ ] Email change sends verification code to new email
- [ ] Password change requires current password entry
- [ ] Biometric toggle controls Face ID / Touch ID / Fingerprint prompt on app launch
- [ ] Account deletion removes all user data from Convex (soft delete with 30-day recovery)
- [ ] Export data generates JSON file with all check-ins, settings, progress (shared via native share sheet)

---

### 7. Subscription & Billing

#### 7.1 Free Trial

**Requirements:**
- **MUST:** 30-day free trial from signup date (preserved from web app)
- **MUST:** Calculate expiry as user.signupDate + 30 days (in user's timezone)
- **MUST:** Paywall triggers when trial expires AND user has no active subscription
- **MUST:** Display days remaining in trial (Settings screen, Dashboard banner)
- **SHOULD:** Push notification 7 days before trial expiry
- **SHOULD:** Push notification 1 day before trial expiry
- **SHOULD:** In-app banner 3 days before expiry ("3 days left in your trial - subscribe now")

**Web App Parity:**
The mobile app maintains the same 30-day trial as the web app. This ensures:
- Consistent user expectations across platforms
- Fair evaluation period for premium features
- Alignment with web app's proven conversion metrics (15% trial-to-paid)

**Acceptance Criteria:**
- [ ] All features accessible during trial
- [ ] Trial countdown accurate (timezone-aware, matches web app logic)
- [ ] Paywall appears exactly at midnight of expiry day (user's timezone)
- [ ] No payment required to start trial
- [ ] Push notifications sent 7 days and 1 day before expiry (if permissions granted)
- [ ] In-app banner shows remaining days starting 3 days before expiry
- [ ] Trial calculation uses same logic as web app (preserves behavior for migrated users)

#### 7.2 Payment Options

**Mobile Priority: In-App Purchase (IAP)**

**Requirements:**
- **MUST:** iOS: Apple App Store In-App Purchase (StoreKit)
- **MUST:** Android: Google Play Billing Library
- **MUST:** $5/month auto-renewing subscription
- **MUST:** Handle subscription status via app store server notifications
- **MUST:** Verify receipts server-side (Convex action via RevenueCat or Apple/Google APIs)
- **MUST:** Support subscription management (cancel, restore purchases)
- **SHOULD:** Offer annual plan ($50/year - 2 months free)
- **SHOULD:** Family Sharing support (iOS) - up to 6 family members

**Alternative: PayPal Subscriptions (Secondary)**
- **MAY:** Offer PayPal as alternative payment method (web view)
- **MAY:** Server-enforced pricing ($5 USD)
- **MAY:** Validate subscription status via PayPal webhooks

**Recommendation:**
**Start with In-App Purchase only** for MVP. IAP is expected by mobile users, offers better UX (native payment sheets), and simplifies subscription management. Add PayPal later if significant user demand.

**IAP Implementation:**
1. Use **RevenueCat** SDK for cross-platform IAP (handles iOS/Android differences)
2. Configure products in App Store Connect + Google Play Console
3. Verify receipts server-side via Convex actions (calls RevenueCat REST API)
4. Store subscription status in Convex user document
5. Listen to server notifications for renewals/cancellations/refunds

**Acceptance Criteria:**
- [ ] Subscription purchase screen shows $5/month plan
- [ ] Native payment sheet appears (iOS: Apple Pay / Card, Android: Google Pay / Card)
- [ ] Purchase succeeds: user.hasActiveSubscription = true in Convex
- [ ] Receipt validated server-side before granting access
- [ ] Subscription auto-renews monthly (handled by App Store / Play Store)
- [ ] User can cancel subscription (deep link to App Store / Play Store settings)
- [ ] "Restore Purchases" button re-checks subscription status
- [ ] Family Sharing enabled for iOS subscription
- [ ] Annual plan shows savings: "$50/year (Save $10)"
- [ ] Subscription status syncs across devices in real-time (Convex)

#### 7.3 Promotional Codes & Extension Codes

**Requirements:**
- **MUST:** Secret extension codes add +30 days access (one-time per code per user)
- **MUST:** "AL1VE" code extends trial by 30 days (case-insensitive) - preserved from web app
- **MUST:** Codes stored in environment variable (e.g., `EXTENSION_CODES=AL1VE,FRIEND2024`)
- **MUST:** Case-insensitive matching
- **MUST:** Add 30 days from current date (not signup date)
- **MUST:** Prevent duplicate redemptions (track redeemed codes per user in Convex)
- **SHOULD:** Admin interface to generate custom codes (future)
- **NICE-TO-HAVE:** Referral codes (give friend 7 days, get 7 days)

**Web App Parity:**
The "AL1VE" promotional code is preserved from the web app. Mobile users can redeem the same codes as web users, ensuring:
- Consistent promotional campaigns across platforms
- Ability to migrate web users with active codes
- Unified code management (single source of truth)

**Acceptance Criteria:**
- [ ] Settings screen has "Redeem Code" input field
- [ ] "AL1VE" code extends access by exactly 30 days (updates user.paidUntil in Convex)
- [ ] Code works regardless of uppercase/lowercase entry (auto-converts)
- [ ] Duplicate redemption shows error: "You've already used this code"
- [ ] Invalid code shows error: "Code not recognized"
- [ ] Success message shows new expiry date: "Access extended until [date]"
- [ ] Code redemption logged in Convex for analytics/fraud detection
- [ ] Multiple unique codes can be redeemed by same user (no limit)
- [ ] Codes sync across devices (redeeming on iPhone blocks redemption on Android)

#### 7.4 Paywall Experience

**Requirements:**
- **MUST:** Block access to Check-In modal after trial expiry (if no active subscription)
- **MUST:** Show paywall screen with:
  - Headline: "Continue Your Practice"
  - Days since signup: "You've been practicing for X days"
  - $5/month pricing (or annual option)
  - Benefits list: Unlimited check-ins, Level progression, Cross-device sync, No ads
  - "Subscribe Now" button â†' Native IAP payment sheet
  - "Restore Purchases" button (for users who subscribed on another device)
  - "Redeem Code" link â†' Code input screen
- **MUST:** Allow access to Settings and History (read-only)
- **SHOULD:** Show testimonial or social proof
- **SHOULD:** Show streak count: "Don't lose your X-day streak!"
- **NICE-TO-HAVE:** Limited-time offer banner (e.g., "50% off first month" - via IAP promotional offers)

**Acceptance Criteria:**
- [ ] Paywall appears only when trial expired AND no active subscription
- [ ] "Check In Now" button redirects to paywall (disabled on Dashboard)
- [ ] Settings and History remain accessible (no check-in creation)
- [ ] Native IAP payment sheet integration functional
- [ ] "Restore Purchases" re-checks subscription status with app stores
- [ ] "Redeem Code" opens code input screen
- [ ] Paywall dismisses immediately after successful subscription purchase
- [ ] Paywall dismisses immediately after valid code redemption
- [ ] Visual design matches app aesthetic (calm, purple accent, serif headings)

---

### 8. Push Notifications

#### Requirements
- **MUST:** Schedule local notifications for check-in reminders (Expo Notifications)
- **MUST:** Respect user's notification preferences and timezone
- **MUST:** Clear notification when check-in completed (if app open)
- **MUST:** Deep link to Check-In modal when notification tapped
- **SHOULD:** Rich notification content (icon, sound, vibration pattern)
- **SHOULD:** Notification badges showing unread count (iOS only)
- **NICE-TO-HAVE:** Actionable notifications ("Complete check-in" button - iOS only)

**Notification Schedule Logic:**
1. Calculate check-in times based on user settings (checks per day, spacing minutes)
2. Schedule local notifications at calculated times (accounting for timezone)
3. Reschedule when settings change (Convex reactive listener)
4. Cancel old notifications, schedule new ones on settings update

**Acceptance Criteria:**
- [ ] Notifications fire at correct local times (not UTC)
- [ ] Notification displays custom message: "Time for your check-in 🌿"
- [ ] Notification includes app icon and custom sound
- [ ] Tapping notification opens app to Check-In modal (deep link)
- [ ] Notification cleared automatically when check-in submitted (if app open)
- [ ] Badge count shows number of pending check-ins (iOS)
- [ ] Notifications respect Quiet Hours setting (no alerts during sleep time)
- [ ] Notifications reschedule when user changes checks per day or spacing

---

### 9. Offline Support

#### Requirements
- **MUST:** Allow check-in creation while offline (queued in local storage)
- **MUST:** Sync queued check-ins to Convex when connection restored
- **MUST:** Show offline indicator in UI (banner or status bar icon)
- **MUST:** Display cached check-in history when offline
- **MUST:** Prevent subscription/payment actions while offline (show error)
- **SHOULD:** Optimistic UI updates (check-in appears immediately, syncs in background)
- **SHOULD:** Handle sync conflicts gracefully (timestamp-based resolution)
- **NICE-TO-HAVE:** Download all check-ins for full offline access

**Offline Flow:**
1. User loses internet connection
2. App detects offline state (NetInfo listener)
3. Check-ins saved to AsyncStorage with pending flag
4. Dashboard shows offline banner: "You're offline. Changes will sync when reconnected."
5. Connection restored
6. App syncs pending check-ins to Convex (mutation queue)
7. Offline banner dismisses

**Acceptance Criteria:**
- [ ] Check-in modal functional while offline
- [ ] Offline check-ins stored in AsyncStorage with timestamp
- [ ] Offline banner appears when connection lost
- [ ] Pending check-ins sync automatically when online
- [ ] Dashboard shows cached stats while offline (last known values)
- [ ] History displays cached check-ins while offline
- [ ] Sync conflicts resolved by timestamp (newer wins)
- [ ] User cannot access paywall/subscription screens while offline (shows error)
- [ ] No data loss during offline usage

---

### 10. Home Screen Widget (iOS)

#### Requirements
- **MUST:** Show current streak count (fire emoji + number)
- **MUST:** Display next check-in time
- **MUST:** Tapping widget opens app to Dashboard
- **SHOULD:** Multiple widget sizes (small, medium)
- **SHOULD:** Widget updates hourly (WidgetKit timeline)
- **NICE-TO-HAVE:** Dynamic island integration (iOS 16+)

**Widget Sizes:**
- **Small:** Streak count only (e.g., "🔥 15 days")
- **Medium:** Streak + next check-in time + "Check In" button

**Acceptance Criteria:**
- [ ] Widget appears in iOS widget gallery
- [ ] Small widget shows streak count with fire emoji
- [ ] Medium widget shows streak + next check-in time
- [ ] Widget updates hourly (or when app opened)
- [ ] Tapping widget deep-links to Dashboard
- [ ] Widget uses app's design tokens (purple accent, dark background)

---

### 11. Biometric Authentication

#### Requirements
- **MUST:** Support Face ID (iOS), Touch ID (iOS), Fingerprint (Android)
- **MUST:** Optional biometric login (toggleable in Settings)
- **MUST:** Fallback to password if biometric fails or unavailable
- **MUST:** Secure token storage (Expo SecureStore)
- **SHOULD:** Biometric prompt on app launch (if enabled)
- **SHOULD:** Custom prompt message: "Unlock Sense to continue your practice"

**Acceptance Criteria:**
- [ ] Face ID / Touch ID / Fingerprint prompt appears on app launch (if enabled)
- [ ] Successful biometric auth loads Dashboard
- [ ] Failed biometric auth shows password input fallback
- [ ] User can disable biometric auth in Settings
- [ ] Auth token stored securely (not in AsyncStorage)
- [ ] Biometric prompt respects device settings (disabled if device lacks biometric hardware)

---

### 12. Cross-Device Sync

#### Requirements
- **MUST:** Real-time sync via Convex reactive queries
- **MUST:** Sync user settings, check-ins, progress, subscription status
- **MUST:** Support multiple devices per user (iPhone + iPad + future web)
- **MUST:** Handle sync conflicts gracefully (last-write-wins for settings)
- **SHOULD:** Visual sync indicator (animated icon when syncing)
- **SHOULD:** Manual sync trigger (pull-to-refresh on Dashboard)

**Sync Flow:**
1. User submits check-in on iPhone
2. Convex mutation writes to database
3. Convex live query triggers on iPad (automatic push)
4. iPad dashboard updates in real-time (no refresh needed)

**Acceptance Criteria:**
- [ ] Check-ins sync instantly across devices (<2 seconds)
- [ ] Settings changes sync in real-time
- [ ] Progress/streak updates reflect immediately on all devices
- [ ] Subscription status syncs (subscribing on iPhone unlocks iPad)
- [ ] Sync indicator shows when data transferring
- [ ] Manual sync works (pull-to-refresh on Dashboard)
- [ ] No duplicate check-ins created during concurrent submissions

---

### 13. Onboarding Experience

#### Requirements
- **MUST:** 3-screen onboarding flow on first launch:
  1. **Welcome:** "Welcome to Sense" + tagline + app preview
  2. **How it Works:** Explain check-in framework with visual example
  3. **Permissions:** Request notifications (optional, can skip)
- **MUST:** Skip button on each screen
- **MUST:** Progress dots indicator
- **SHOULD:** Animated illustrations (Lottie files)
- **SHOULD:** Short, scannable copy (1-2 sentences per screen)
- **NICE-TO-HAVE:** Interactive check-in demo (try before signup)

**Acceptance Criteria:**
- [ ] Onboarding shows only on first launch (flag in AsyncStorage)
- [ ] Users can skip to signup/login at any time
- [ ] Progress dots show current screen (1/3, 2/3, 3/3)
- [ ] Animations smooth (Lottie or React Native Reanimated)
- [ ] "Get Started" button on final screen navigates to signup
- [ ] Onboarding never shows again after completion

---

### 14. Accessibility (WCAG 2.1 AA)

#### Requirements
- **MUST:** Screen reader support (VoiceOver, TalkBack)
- **MUST:** All interactive elements labeled (accessibilityLabel)
- **MUST:** Sufficient color contrast (â‰¥4.5:1 for text)
- **MUST:** Touch targets â‰¥44pt (iOS) / 48dp (Android)
- **MUST:** Keyboard navigation (external keyboard support)
- **SHOULD:** Reduce motion support (respects device settings)
- **SHOULD:** Dynamic type scaling (respects iOS/Android text size settings)
- **NICE-TO-HAVE:** Voice input for check-ins (speech-to-text)

**Acceptance Criteria:**
- [ ] All buttons/inputs have accessibilityLabel
- [ ] Screen reader announces interactive elements correctly
- [ ] Text contrast meets WCAG AA standards
- [ ] Touch targets minimum 44x44 points
- [ ] Animations reduce/disable when prefers-reduced-motion enabled
- [ ] Text scales with system font size settings
- [ ] Modal dismiss gestures work with screen reader enabled

---

## User Stories

### Epic 1: Mobile Onboarding

**US-1.1:** As a new user, I want a quick onboarding experience so that I understand the app without reading lengthy tutorials.
**Acceptance:** 3-screen onboarding with skip option, <60 seconds to complete.

**US-1.2:** As a new user, I want to sign up with email and password so that I can create an account quickly.
**Acceptance:** Signup form validates inputs, auto-detects timezone, creates account, navigates to Dashboard.

**US-1.3:** As a returning user, I want to log in with Face ID so that I can access the app instantly.
**Acceptance:** Face ID prompt on launch, successful auth loads Dashboard.

---

### Epic 2: Daily Check-In Practice

**US-2.1:** As a Level 1 user, I want suggestion lists for sensations so that I don't have to invent vocabulary.
**Acceptance:** Text input shows dropdown suggestions, tapping inserts text.

**US-2.2:** As a user, I want haptic feedback when I submit a check-in so that I feel a satisfying sense of completion.
**Acceptance:** Haptic pulse (notificationOccurred) triggers on submit.

**US-2.3:** As a user, I want a 15-second pause before I can close the modal so that I reflect mindfully.
**Acceptance:** Close button hidden until countdown reaches 0.

**US-2.4:** As a Level 2 user, I want my previous entries suggested so that I can quickly select common patterns.
**Acceptance:** Autocomplete shows user's last 50 unique entries per field.

---

### Epic 3: Progress Tracking

**US-3.1:** As a Level 1 user, I want to see my progress toward Level 2 in real-time so that I stay motivated.
**Acceptance:** Dashboard progress bar updates instantly after check-in (Convex reactivity).

**US-3.2:** As a user, I want to maintain a streak that persists across devices so that I can switch between phone and tablet.
**Acceptance:** Streak syncs via Convex, consistent across iPhone and iPad.

**US-3.3:** As a user, I want a celebration when I unlock Level 2 so that I feel accomplished.
**Acceptance:** Full-screen modal with confetti animation + haptic feedback.

---

### Epic 4: Notifications & Reminders

**US-4.1:** As a user, I want push notifications at my scheduled check-in times so that I build a consistent habit.
**Acceptance:** Notifications fire at calculated times (respecting timezone and spacing).

**US-4.2:** As a user, I want to tap a notification and immediately start a check-in so that I minimize friction.
**Acceptance:** Notification tap deep-links to Check-In modal.

**US-4.3:** As a user, I want to set quiet hours so that I'm not disturbed during sleep.
**Acceptance:** No notifications sent during configured quiet hours (e.g., 10 PM - 7 AM).

---

### Epic 5: History & Insights

**US-5.1:** As a user, I want to view my check-in history offline so that I can reflect during flights or commutes.
**Acceptance:** History page displays cached check-ins when offline.

**US-5.2:** As a user, I want to filter check-ins by time period so that I focus on recent patterns.
**Acceptance:** Segmented control (Today / Week / Month) updates view instantly.

**US-5.3:** As a user, I want to export my history as PDF so that I can share with my therapist.
**Acceptance:** "Export" button generates PDF, opens native share sheet.

---

### Epic 6: Subscription Management

**US-6.1:** As a user, I want to subscribe via Apple Pay so that payment is instant and secure.
**Acceptance:** IAP payment sheet shows Apple Pay option, purchase completes in <30 seconds.

**US-6.2:** As a user, I want to restore my subscription on a new device so that I don't lose access.
**Acceptance:** "Restore Purchases" button re-validates receipt, unlocks app.

**US-6.3:** As a user, I want to redeem an extension code so that I can try the app longer before subscribing.
**Acceptance:** Code input extends access by 30 days, shows success message.

---

### Epic 7: Cross-Device Experience

**US-7.1:** As a user, I want my check-ins to sync instantly across my iPhone and iPad so that I have a consistent experience.
**Acceptance:** Check-in on iPhone appears on iPad within 2 seconds (Convex live query).

**US-7.2:** As a user, I want my streak to be consistent across devices so that I don't lose progress.
**Acceptance:** Streak calculated server-side (Convex), synced to all devices.

---

## Technical Requirements

### Architecture

**Stack (Implemented):**
- **Frontend:** React Native 0.81.5 + TypeScript 5.9.3
- **Framework:** Expo SDK 54.0.23 (managed workflow)
- **Backend:** Convex (serverless functions + database)
- **Auth:** Convex Auth (with expo-local-authentication for biometrics)
- **Payment:** RevenueCat (iOS/Android IAP) - planned for Phase 2
- **Notifications:** Expo Notifications (with expo-haptics)
- **State Management:** Convex reactive queries (no Redux/Zustand needed)
- **Navigation:** Expo Router (file-based routing)
- **Styling:** NativeWind 4.2.1 (Tailwind for React Native)
- **Development Platform:** Windows 11 (Android-first development via Expo Go)

**Project Structure (Current Implementation):**
```
Sense/
├── app/                      # Expo Router pages
│   ├── (auth)/               # Auth flow
│   │   ├── _layout.tsx       # Auth layout (light gray background)
│   │   └── welcome.tsx       # Welcome screen (Violet Bloom theme)
│   ├── (tabs)/               # Main app tabs (placeholder)
│   ├── modal/
│   │   └── check-in.tsx      # Check-in modal (planned)
│   ├── _layout.tsx           # Root layout with StatusBar
│   └── index.tsx             # Entry point (redirect)
├── components/               # Reusable UI components
│   ├── Button.tsx            # âœ… Violet primary/secondary/destructive variants
│   ├── Card.tsx              # âœ… White cards with violet/gray borders
│   ├── Input.tsx             # âœ… Clean inputs with light borders
│   ├── Dropdown.tsx          # âœ… Native picker with violet highlights
│   └── Modal.tsx             # âœ… Full-screen modal component
├── convex/                   # Convex backend
│   ├── schema.ts             # âœ… Database schema (users, checkIns, userSettings)
│   ├── checkIns.ts           # âœ… Check-in queries/mutations with progress tracking
│   ├── users.ts              # âœ… User management (CRUD, progress, Level 2 checks)
│   ├── convex.json           # Convex configuration
│   └── tsconfig.json         # TypeScript config for Convex
├── lib/                      # Utilities
│   └── constants.ts          # âœ… Sensations, body parts, emotions, COLORS
├── hooks/                    # Custom hooks (planned)
├── assets/                   # Images, fonts (empty for MVP)
├── app.json                  # âœ… Expo config (violet theme, Android perms)
├── tailwind.config.js        # âœ… Violet Bloom color system
├── metro.config.js           # Metro bundler with NativeWind
├── global.css                # Tailwind base styles
├── nativewind-env.d.ts       # TypeScript definitions for NativeWind
├── tsconfig.json             # TypeScript configuration
├── package.json              # âœ… Dependencies (Expo 54, RN 0.81.5, Convex, NativeWind)
├── README.md                 # âœ… Setup instructions
├── QUICKSTART_WINDOWS.md     # âœ… Windows/Android quick start guide
└── PRD.md                    # This document
```

**Implementation Status:**
- âœ… Core project structure set up
- âœ… NativeWind 4.2.1 configured with Violet Bloom theme
- âœ… All UI components created (Button, Card, Input, Dropdown, Modal)
- âœ… Convex backend schema defined
- âœ… Convex backend functions (users.ts, checkIns.ts)
- âœ… Expo Router navigation configured
- âœ… TypeScript strict mode enabled
- âœ… Metro bundler configured for Node.js v22 compatibility
- ❌ Check-in modal implementation (pending)
- ❌ Authentication flow (pending - Convex Auth integration)
- ❌ Dashboard screen (pending)
- ❌ History screen (pending)
- ❌ Settings screen (pending)
- ❌ Push notifications (pending)
- ❌ RevenueCat integration (pending)

---

### Convex Backend

**Why Convex?**
1. **Real-time reactivity:** Instant cross-device sync without polling
2. **Serverless simplicity:** No Express boilerplate, zero DevOps
3. **Type-safe:** Automatic TypeScript type generation
4. **Offline-first:** Built-in optimistic updates and conflict resolution
5. **Live queries:** React components auto-update when data changes

**Database Schema (Convex):**

```typescript
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    timezone: v.string(), // IANA timezone
    signupDate: v.number(), // Unix timestamp
    level: v.number(), // 1 or 2
    hasActiveSubscription: v.boolean(),
    subscriptionExpiresAt: v.optional(v.number()), // Unix timestamp
    accessUntil: v.optional(v.number()), // Unix timestamp (includes trial + extensions)
    progress: v.object({
      consecutiveDays: v.number(),
      totalCheckins: v.number(),
      todayCheckins: v.number(),
      lastCheckinDate: v.string(), // ISO date
      lastProgressCalcAt: v.number(), // Unix timestamp
    }),
    redeemedCodes: v.array(v.string()), // Track redeemed extension codes
  })
    .index("by_email", ["email"]),

  checkIns: defineTable({
    userId: v.id("users"),
    sensation: v.string(),
    bodyPart: v.string(),
    emotion: v.string(),
    note: v.optional(v.string()),
    createdAt: v.number(), // Unix timestamp
    timezone: v.string(), // User's timezone at time of check-in
  })
    .index("by_user", ["userId", "createdAt"]),

  userSettings: defineTable({
    userId: v.id("users"),
    checksPerDay: v.number(), // 1-5
    spacingMinutes: v.number(), // 30-480
    notificationsEnabled: v.boolean(),
    notificationSound: v.optional(v.string()), // "gentle", "default", "silent"
    quietHoursStart: v.optional(v.number()), // 22 = 10 PM
    quietHoursEnd: v.optional(v.number()), // 7 = 7 AM
  })
    .index("by_user", ["userId"]),
});
```

**Key Convex Queries/Mutations:**

```typescript
// convex/checkIns.ts

// Query: Get user's check-ins with pagination
export const list = query({
  args: {
    limit: v.optional(v.number()),
    cursor: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) throw new Error("Not authenticated");
    
    // ... fetch check-ins with pagination
  },
});

// Mutation: Create check-in + recalculate progress
export const create = mutation({
  args: {
    sensation: v.string(),
    bodyPart: v.string(),
    emotion: v.string(),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) throw new Error("Not authenticated");
    
    // Check access (trial or subscription)
    const accessCheck = await ctx.runQuery(api.access.checkAccess);
    if (!accessCheck.hasAccess) {
      throw new Error("Subscription required");
    }
    
    // Create check-in
    const checkInId = await ctx.db.insert("checkIns", {
      userId: user.subject,
      ...args,
      createdAt: Date.now(),
      timezone: user.timezone, // From user document
    });
    
    // Recalculate progress
    await ctx.runMutation(api.progress.recalculate, {
      userId: user.subject,
    });
    
    return { checkInId };
  },
});
```

```typescript
// convex/progress.ts

// Query: Get user's current level and progress
export const get = query({
  handler: async (ctx) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) throw new Error("Not authenticated");
    
    const userData = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", user.email))
      .first();
    
    return {
      level: userData.level,
      progress: userData.progress,
      unlocked: userData.level === 2,
    };
  },
});

// Mutation: Recalculate progress (streak, total, level unlock)
export const recalculate = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    // Fetch all check-ins
    const checkIns = await ctx.db
      .query("checkIns")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
    
    // Calculate streak (consecutive days with ≥1 check-in)
    const streakDays = calculateStreak(checkIns, userData.timezone);
    const totalCheckins = checkIns.length;
    
    // Level 2 unlock logic
    const unlocked = streakDays >= 30 && totalCheckins >= 30;
    const newLevel = unlocked ? 2 : 1;
    
    // Update user document
    await ctx.db.patch(args.userId, {
      level: newLevel,
      progress: {
        consecutiveDays: streakDays,
        totalCheckins,
        todayCheckins: calculateTodayCount(checkIns, userData.timezone),
        lastCheckinDate: getLastCheckinDate(checkIns),
        lastProgressCalcAt: Date.now(),
      },
    });
    
    return { unlocked, level: newLevel };
  },
});
```

---

### React Native Frontend

**Key Dependencies:**
```json
{
  "dependencies": {
    "expo": "~52.0.0",
    "react-native": "0.76.0",
    "convex": "^1.16.0",
    "expo-router": "~4.0.0",
    "nativewind": "^4.0.1",
    "expo-notifications": "~0.28.0",
    "expo-secure-store": "~13.0.0",
    "expo-local-authentication": "~14.0.0",
    "@react-native-async-storage/async-storage": "^2.0.0",
    "react-native-reanimated": "~3.10.0",
    "react-native-gesture-handler": "~2.16.0",
    "date-fns": "^3.0.0",
    "date-fns-tz": "^3.0.0"
  },
  "devDependencies": {
    "@types/react-native": "~0.73.0",
    "typescript": "~5.6.0",
    "tailwindcss": "^3.4.0"
  }
}
```

**Navigation (Expo Router):**
```
app/
├── (auth)/
│   ├── login.tsx
│   └── signup.tsx
├── (tabs)/
│   ├── _layout.tsx          # Tab navigator
│   ├── index.tsx            # Dashboard
│   ├── history.tsx          # History
│   └── settings.tsx         # Settings
├── modal/
│   └── check-in.tsx         # Check-in modal (presented as modal)
├── _layout.tsx              # Root layout (auth provider)
└── index.tsx                # Entry redirect
```

**State Management:**
No Redux or Zustand needed. Convex reactive queries handle all state:

```typescript
// hooks/useCheckIns.ts
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

export function useCheckIns() {
  const checkIns = useQuery(api.checkIns.list, { limit: 50 });
  return checkIns; // Auto-updates when data changes
}
```

---

### Payment Integration (RevenueCat)

**Why RevenueCat?**
1. Unified API for iOS and Android IAP
2. Server-side receipt validation
3. Built-in subscription status webhooks
4. Analytics dashboard (conversion, churn, revenue)
5. Supports paywalls, promotional offers, family sharing

**Setup:**
1. Configure products in App Store Connect + Google Play Console
2. Add RevenueCat SDK to app
3. Create Convex webhook endpoint for subscription events
4. Validate purchases server-side via RevenueCat API

**Flow:**
```
User taps "Subscribe" 
  → RevenueCat.purchasePackage(monthly)
  → Native IAP sheet appears
  → User completes purchase
  → RevenueCat validates receipt
  → Webhook triggers Convex mutation
  → Convex updates user.hasActiveSubscription = true
  → Paywall dismisses
```

**Convex Webhook Handler:**
```typescript
// convex/subscriptions.ts (HTTP action)
export const revenueCatWebhook = httpAction(async (ctx, request) => {
  const payload = await request.json();
  
  // Verify webhook signature (RevenueCat secret)
  // ... signature validation logic
  
  // Handle subscription event
  if (payload.event.type === "INITIAL_PURCHASE" || 
      payload.event.type === "RENEWAL") {
    const userId = payload.event.app_user_id;
    const expiresAt = payload.event.expiration_at_ms;
    
    await ctx.runMutation(api.users.updateSubscription, {
      userId,
      hasActiveSubscription: true,
      subscriptionExpiresAt: expiresAt,
    });
  }
  
  // Handle cancellation
  if (payload.event.type === "CANCELLATION") {
    // ... mark subscription as cancelled
  }
  
  return new Response("OK", { status: 200 });
});
```

---

### Notification System (Expo Notifications)

**Implementation:**

```typescript
// lib/notificationUtils.ts
import * as Notifications from 'expo-notifications';
import { calculateCheckInTimes } from './dateUtils';

export async function scheduleCheckInNotifications(
  checksPerDay: number,
  spacingMinutes: number,
  timezone: string
) {
  // Cancel existing notifications
  await Notifications.cancelAllScheduledNotificationsAsync();
  
  // Calculate check-in times for today
  const times = calculateCheckInTimes(checksPerDay, spacingMinutes, timezone);
  
  // Schedule notifications for each time
  for (const time of times) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Time for your check-in 🌿",
        body: "Take a moment to notice what's happening in your body.",
        sound: "gentle-chime.wav",
        badge: 1,
      },
      trigger: {
        hour: time.hour,
        minute: time.minute,
        repeats: true, // Daily repeat
      },
    });
  }
}
```

---

### Deployment

**Development:**
```bash
npx expo start         # Start dev server
npx expo start --ios   # Open in iOS Simulator
npx expo start --android # Open in Android Emulator
```

**Production Build (EAS):**
```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for iOS
eas build --platform ios --profile production

# Submit to TestFlight
eas submit --platform ios --latest

# Build for Android
eas build --platform android --profile production

# Submit to Google Play (internal testing)
eas submit --platform android --latest
```

**Convex Deployment:**
```bash
npx convex deploy --prod
```

**Environment Variables:**
```
# .env
CONVEX_URL=https://your-project.convex.cloud
EXPO_PUBLIC_REVENUECAT_IOS_KEY=appl_...
EXPO_PUBLIC_REVENUECAT_ANDROID_KEY=goog_...
EXTENSION_CODES=SENSE-EXTEND-30,FRIEND2024
```

---

## User Experience & Design

### Design Principles

1. **Native Feel:** Platform-specific UI patterns (iOS: bottom tab bar, Android: material design)
2. **Calm & Contemplative:** Dark theme default, generous whitespace, smooth animations
3. **Minimalist Interface:** One primary action per screen, no clutter
4. **Haptic Feedback:** Tactile responses for important actions
5. **Accessibility First:** Screen reader support, dynamic type, high contrast

---

### Color Palette

**Violet Bloom Theme (Implemented):**
This is the current design system inspired by modern wellness apps with a calming violet accent.

**Primary Colors:**
- Primary: `#7033ff` (Violet - main brand color)
  - Light: `#8f5aff`
  - Dark: `#5a1aff`
- Secondary: `#edf0f4` (Light gray - surfaces)
  - Light: `#fdfdfd`
  - Dark: `#e2e6ea`
- Accent: `#e26bff` (Bright violet - highlights)
  - Light: `#f1a2ff`
  - Dark: `#d340ff`

**Background & Foreground:**
- Background: `#fdfdfd` (Off-white - main background)
  - Card: `#ffffff` (Pure white - card backgrounds)
  - Muted: `#f5f5f5` (Light gray - subtle backgrounds)
- Foreground: `#080808` (Near-black - primary text)
  - Muted: `#525252` (Dark gray - secondary text)
  - Light: `#a0a0a0` (Medium gray - tertiary text)

**Borders:**
- Border: `#e7e7ee` (Light purple-gray)
  - Light: `#f0f0f5` (Very light border)

**Chart Colors (Progressive Violet Scale):**
- Chart 1: `#7033ff`
- Chart 2: `#8f5aff`
- Chart 3: `#a675ff`
- Chart 4: `#bd90ff`
- Chart 5: `#d4abff`

**Functional Colors:**
- Success: `#34D399` (Gentle green)
- Warning: `#FBBF24` (Warm amber)
- Danger: `#F87171` (Soft red)

**Platform Notes:**
- Light mode is the default and only theme in MVP
- Dark mode planned for Phase 2
- All colors meet WCAG AA contrast requirements
- Platform-specific shadows and elevations applied via NativeWind

---

### Typography

**System Fonts (Native):**
- **iOS:** SF Pro Display (headings), SF Pro Text (body)
- **Android:** Roboto (headings), Roboto (body)

**Scale:**
- Hero: 32pt / bold
- H1: 28pt / semibold
- H2: 22pt / semibold
- Body: 17pt / regular
- Caption: 14pt / regular

---

### Components (NativeWind + Custom)

**NativeWind Classes:**
```tsx
// Button
<Pressable className="bg-violet-500 px-6 py-3 rounded-xl">
  <Text className="text-white font-semibold">Check In Now</Text>
</Pressable>

// Card
<View className="bg-surface p-6 rounded-2xl shadow-md">
  <Text className="text-2xl font-bold text-white">Total Check-Ins</Text>
  <Text className="text-4xl font-bold text-violet-400">142</Text>
</View>
```

**Custom Components:**
- `Button.tsx` - Pressable with haptic feedback
- `Card.tsx` - Elevated container with shadow
- `Input.tsx` - Text input with suggestion dropdown
- `Modal.tsx` - Full-screen modal with backdrop
- `ProgressBar.tsx` - Animated progress indicator
- `Badge.tsx` - Level indicator pill

---

### Animations (React Native Reanimated)

**Principles:**
- 200-300ms durations (smooth but not slow)
- Spring animations for natural motion
- Shared element transitions (Expo Router)
- Respect `prefers-reduced-motion`

**Examples:**
```typescript
// Check-in modal entrance
const modalScale = useSharedValue(0);
const modalOpacity = useSharedValue(0);

useEffect(() => {
  modalScale.value = withSpring(1);
  modalOpacity.value = withTiming(1, { duration: 300 });
}, []);

// Streak fire icon bounce
const streakScale = useSharedValue(1);
useEffect(() => {
  streakScale.value = withRepeat(
    withSequence(
      withSpring(1.2),
      withSpring(1)
    ),
    -1, // Infinite
    true
  );
}, []);
```

---

## Business Model

### Pricing Strategy

**Free Trial:**
- 7 days from signup (mobile users expect shorter trials)
- Full feature access
- No credit card required

**Subscription:**
- $4.99 USD/month (auto-renewing)
- $49.99 USD/year (save 2 months - $9.98 savings)
- Family Sharing (iOS): Up to 6 family members

**Extension Codes:**
- Secret codes for marketing campaigns
- Add +30 days access per code
- One-time redemption per code per user

**Platform Fees:**
- Apple: 30% (first year), 15% (year 2+)
- Google: 30% (first year), 15% (year 2+)
- RevenueCat: Free tier (0-$2.5k MRR), then 1% of revenue

---

### Revenue Projections (Year 1)

**Assumptions:**
- 10,000 installs
- 50% complete onboarding (5,000 registered users)
- 20% trial-to-paid conversion (1,000 paid users)
- 80% monthly retention
- 30% opt for annual plan
- Average 10 months paid per user

**Revenue:**
- Monthly subscribers: 700 × $4.99 × 10 months = $34,930
- Annual subscribers: 300 × $49.99 = $14,997
- **Total Gross Revenue:** $49,927

**After Platform Fees (30%):**
- **Net Revenue (Year 1):** $34,949 ARR

**Year 2+ (15% fees):**
- **Net Revenue (Projected):** ~$60k ARR

---

### Competitive Landscape

| App | Price | Platform | Focus | Differentiator |
|-----|-------|----------|-------|----------------|
| Calm | $70/year | iOS/Android/Web | Meditation + sleep | Celebrity narrators, extensive library |
| Headspace | $70/year | iOS/Android/Web | Mindfulness | Gamification, structured courses |
| Insight Timer | Free / $60/year | iOS/Android | Meditation library | 100k+ tracks, community |
| Bearable | $50/year | iOS/Android | Symptom tracking | Charts, correlations, mood tracking |
| **Sense** | **$60/year** | **iOS/Android** | **Somatic awareness** | **Structured check-ins, real-time sync, affordable** |

**Sense Advantages:**
1. **Somatic-first:** Only app focused on body-emotion connection
2. **Real-time sync:** Convex enables instant cross-device updates
3. **Progressive unlocking:** Gamified habit formation
4. **Affordable:** 3x cheaper than Calm/Headspace
5. **Native experience:** Push notifications, offline, biometrics

---

## Success Metrics

### North Star Metric
**Weekly Active Users (WAU) with â‰¥5 check-ins**

---

### Key Performance Indicators (KPIs)

**Acquisition:**
- App Store installs per week (target: 200/week)
- Onboarding completion rate (target: 60%)
- Registration rate (target: 50% of installs)

**Activation:**
- % users who complete first check-in within 24 hours (target: 70%)
- % users who complete â‰¥3 check-ins in first week (target: 50%)

**Engagement:**
- Average check-ins per active user per day (target: 3.0)
- Daily Active Users (DAU) / Weekly Active Users (WAU) ratio (target: 0.5)
- Average consecutive day streak (target: 20 days)

**Retention:**
- Day 7 retention (target: 60%)
- Day 30 retention (target: 40%)
- Monthly retention for paid users (target: 80%)

**Revenue:**
- Trial-to-paid conversion rate (target: 20%)
- Monthly Recurring Revenue (MRR) (target: $4k by Month 12)
- Customer Lifetime Value (LTV) (target: $50)
- Churn rate (target: <20%/month)

**Progression:**
- % users who unlock Level 2 (target: 30% of active users)
- Average days to unlock Level 2 (target: 40 days)

---

### Analytics Implementation

**Events to Track:**
- App opened
- Onboarding completed
- User registered
- Check-in submitted (sensation, bodyPart, emotion, note presence, level)
- Level 2 unlocked
- Settings changed (checksPerDay, timezone, notifications)
- Subscription purchased (monthly / annual)
- Subscription cancelled
- Extension code redeemed
- Notification received / tapped
- Session duration

**Tools:**
- **Expo Analytics:** Built-in (basic metrics)
- **PostHog:** Product analytics, session replay
- **RevenueCat:** Subscription analytics
- **App Store Connect / Google Play Console:** Download/revenue metrics

---

## Release Roadmap

### Phase 1: MVP (Alpha)
**Timeline:** Q1 2026 (3 months)
**Target:** 100 internal testers (TestFlight / Google Play Internal Testing)

**Features:**
- âœ… Authentication (email/password + biometrics)
- âœ… Check-in modal (Level 1)
- âœ… Level progression system (unlock at 30 days + 30 check-ins)
- âœ… Dashboard with stats (streak, total, last practice)
- âœ… History page (infinite scroll)
- âœ… Settings (schedule, timezone, notifications)
- âœ… Push notifications (local scheduling)
- âœ… Offline support (queued check-ins)
- âœ… Dark mode UI
- âœ… Convex backend (real-time sync)

**Success Criteria:**
- 100% tester adoption (all 100 testers complete onboarding)
- 60% Day 7 retention
- <5 critical bugs
- <2 second app launch time

---

### Phase 2: Beta (Public Testing)
**Timeline:** Q2 2026 (2 months)
**Target:** 500 public beta testers (TestFlight / Google Play Open Testing)

**Features:**
- âœ… Level 2 freestyle input
- âœ… In-App Purchase (RevenueCat)
- âœ… Paywall experience
- âœ… Extension codes
- âœ… Home screen widget (iOS)
- âœ… Haptic feedback throughout
- âœ… Onboarding tutorial (3 screens)
- âœ… Password reset flow
- âœ… Swipe-to-delete check-ins

**Success Criteria:**
- 500 beta signups
- 15% trial-to-paid conversion
- 70% Day 7 retention
- â‰¥4.5 star average rating (TestFlight reviews)
- <10 critical bugs

---

### Phase 3: Public Launch (v1.0)
**Timeline:** Q3 2026 (1 month)
**Target:** App Store + Google Play public release

**Features:**
- âœ… App Store Optimization (screenshots, description, video preview)
- âœ… Social sharing (invite friends)
- âœ… Export history (PDF via share sheet)
- âœ… Accessibility audit (VoiceOver, TalkBack)
- âœ… Analytics integration (PostHog)
- âœ… Customer support (in-app help center)

**Launch Checklist:**
- [ ] App Store Connect submission approved
- [ ] Google Play Console submission approved
- [ ] Privacy policy published
- [ ] Terms of service published
- [ ] Landing page live (sense.app)
- [ ] Social media accounts created (Instagram, Twitter)
- [ ] Press kit prepared
- [ ] Influencer outreach (5-10 wellness creators)

**Success Criteria:**
- 2,000 downloads in first month
- 20% trial-to-paid conversion
- 75% Day 7 retention
- â‰¥4.5 star rating (both stores)
- Featured in App Store "New Apps We Love" (aspirational)

---

### Phase 4: Growth & Retention
**Timeline:** Q4 2026 (3 months)

**Features:**
- [ ] Data visualizations (emotion trends, body part heatmap)
- [ ] Apple Watch app (complications, check-ins)
- [ ] Siri Shortcuts ("Hey Siri, start my check-in")
- [ ] iPad-optimized layouts
- [ ] Quiet hours customization (per weekday)
- [ ] Notification sound library (8+ gentle chimes)
- [ ] Social features (anonymous community insights)
- [ ] Referral program (invite friend â†' both get 7 days free)

**Success Criteria:**
- 5,000 active users
- 25% trial-to-paid conversion
- 80% monthly retention (paid users)
- $4k MRR
- â‰¥4.7 star rating

---

### Phase 5: Platform Expansion
**Timeline:** 2027

**Features:**
- [ ] Expo Web (Progressive Web App)
- [ ] Tablet-first experience (landscape mode)
- [ ] Therapist portal (view client check-ins with permission)
- [ ] Voice input for check-ins (accessibility)
- [ ] AI insights ("You tend to feel tension in shoulders on Mondays")
- [ ] Integration with Apple Health / Google Fit
- [ ] Team/family plans
- [ ] Multi-language support (Spanish, French, German)

---

## Future Considerations

### Technical Debt & Improvements

1. **Offline-First Architecture**
   - Current: Queued check-ins sync on reconnect
   - Future: Full CRDTs (Conflict-Free Replicated Data Types) for complex offline scenarios
   - Impact: Better handling of simultaneous edits across devices

2. **Performance Optimization**
   - Virtualized lists (FlashList) for 1,000+ check-ins
   - Image caching (expo-image with blurhash placeholders)
   - Bundle size reduction (<10 MB per platform)
   - Startup time optimization (<2 seconds cold start)

3. **Advanced Notifications**
   - Actionable notifications (iOS: "Complete Check-In" button opens modal)
   - Notification grouping (multiple reminders stacked)
   - Smart scheduling (ML-based optimal times based on user behavior)

4. **Security Enhancements**
   - Certificate pinning (prevent MITM attacks)
   - Jailbreak/root detection (security warning)
   - Encrypted local storage (SQLCipher for sensitive data)
   - Regular security audits

5. **Observability**
   - Error tracking (Sentry)
   - Performance monitoring (Datadog)
   - Session replay (PostHog)
   - Crash analytics (Firebase Crashlytics)

---

### Feature Ideas (Backlog)

**Habit Building:**
- Streak freeze (1 per month - preserve streak if missed day)
- Milestone celebrations (7-day, 30-day, 100-day badges)
- Habit stacking suggestions ("Check in after morning coffee")

**Social & Community:**
- Anonymous community board ("What others are noticing today")
- Friend check-ins (accountability partners)
- Therapist sharing (grant read-only access to clinician)

**Insights & Analytics:**
- Emotion frequency chart (bar chart of top 10 emotions)
- Body part heatmap (visual body diagram)
- Time-of-day patterns ("You feel anxiety most at 3 PM")
- Correlation insights ("Tightness in jaw â†' anger 80% of the time")

**Integrations:**
- Apple Health (export check-ins as mindful minutes)
- Google Fit (export as meditation sessions)
- Oura Ring (correlate check-ins with sleep data)
- Therapy platforms (BetterHelp, Talkspace API)

**Accessibility:**
- Voice control ("Hey Siri, log a check-in")
- Dictation mode (speech-to-text for all fields)
- Color blind modes
- Large text mode (â‰¥200% scaling)

**Gamification:**
- Achievement system (badges, trophies)
- Leaderboards (opt-in, anonymous)
- Challenges ("30-day streak challenge")

---

### Market Expansion

**Geographic:**
- Initial: US, Canada, UK, Australia
- Phase 2: Europe (Germany, France, Spain, Netherlands)
- Phase 3: Asia-Pacific (Japan, South Korea, Singapore)
- Localization: Translations + culturally adapted content

**Demographic:**
- Current: 25-45 professionals
- Future: College students (campus wellness programs)
- Future: Seniors (chronic pain, loneliness, aging)
- Future: Clinical populations (PTSD, trauma recovery with therapist oversight)

**B2B Opportunities:**
- Corporate wellness programs (Lyra Health, Modern Health partnerships)
- Universities (student mental health services)
- Healthcare providers (prescription for somatic therapy homework)
- Yoga studios / meditation centers (bulk licensing)

---

## Risks & Mitigations

### Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Convex downtime | Low | High | Add fallback backend (Supabase), offline queue |
| RevenueCat API outage | Low | High | Cache subscription status locally, retry logic |
| Push notification unreliability | Medium | Medium | Email notifications as fallback, in-app reminders |
| React Native performance issues | Medium | Medium | Profile with Flipper, optimize re-renders, use FlashList |
| App rejection (App Store / Play Store) | Medium | High | Follow guidelines strictly, test IAP thoroughly |
| Data sync conflicts | Low | Medium | Convex handles conflicts, add timestamp-based resolution |

---

### Business Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Low trial-to-paid conversion (<15%) | Medium | High | A/B test trial length (3/7/14 days), improve onboarding |
| High churn (>25%/month) | Medium | High | User interviews, add retention features (streaks, social) |
| App Store visibility (not featured) | High | Medium | ASO optimization, influencer marketing, press outreach |
| Competitor launches similar app | Medium | Medium | Focus on niche (somatic), build community, iterate faster |
| Platform fee increase (Apple/Google 30%â†'40%) | Low | High | Diversify to web (Expo Web), offer direct subscriptions |

---

### User Experience Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Users don't understand somatic framework | High | High | Onboarding tutorial, tooltips, educational content in-app |
| Notification fatigue (too many alerts) | Medium | Medium | Quiet hours, max 5 check-ins/day, smart scheduling |
| 15-second timer feels too long | Medium | Medium | A/B test (10s / 15s / 20s), allow skip for Level 2 |
| Level 2 requirements too difficult | Medium | Medium | Analytics on unlock rate, adjust if <20% achieve |
| Mobile app feels sluggish | Medium | High | Performance profiling, optimize animations, reduce bundle size |

---

## Appendix

### Glossary

- **Somatic:** Relating to the body, especially as distinct from the mind
- **Check-In:** A recorded instance of noticing sensations, body location, and emotions
- **Streak:** Consecutive days with at least one check-in (resets at midnight in user's timezone)
- **Level 1:** Beginner state with suggestion lists
- **Level 2:** Advanced state with freestyle text input + notes (unlocks at 30-day streak + 30 total check-ins)
- **Extension Code:** Secret code adding +30 days access (one-time per code)
- **IANA Timezone:** Standard timezone identifier (e.g., "America/New_York", "Europe/London")
- **RevenueCat:** Service for managing in-app subscriptions (iOS/Android)
- **Convex:** Backend-as-a-service with real-time database and serverless functions
- **Expo:** Framework for building React Native apps with managed workflow
- **EAS:** Expo Application Services (cloud build/submit service)

---

### References

**Somatic Practices:**
- Somatic ExperiencingÂ® (Peter Levine)
- The Body Keeps the Score (Bessel van der Kolk)
- Polyvagal Theory (Stephen Porges)
- Trauma + Somatics "Soma Check-In" practice (this app's framework source)

**Design Inspiration:**
- Calm (meditation app UX)
- Headspace (gamification)
- Notion (clean mobile UI)
- Things 3 (iOS design patterns)
- Bear (typography, dark mode)

**Technical Resources:**
- [Convex Docs](https://docs.convex.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [RevenueCat Docs](https://www.revenuecat.com/docs/)
- [NativeWind Docs](https://www.nativewind.dev/)

---

### Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.1 | Nov 12, 2025 | Product Team | Updated with implementation details: Violet Bloom theme, Windows/Android development setup, Metro bundler fixes, project structure completed |
| 2.0 | Nov 11, 2025 | Product Team | Complete rewrite for React Native + Expo + Convex stack |
| 1.0 | Oct 21, 2025 | Product Team | Initial PRD (web app - React + Express + PostgreSQL) |

---

## Next Steps

### Immediate Actions (Current Week)

1. **âœ… Auth Provider Decision:**
   - ~~Evaluate: Convex Auth, Clerk, Supabase Auth~~
   - **Decision:** Convex Auth for MVP simplicity
   - Status: Decided - ready for implementation

2. **âœ… Project Setup:**
   - ~~Initialize Expo project~~
   - ~~Install Convex~~
   - ~~Configure NativeWind + Tailwind~~
   - ~~Set up Expo Router (file-based routing)~~
   - Status: **Completed** - Project fully initialized

3. **âœ… Design System:**
   - ~~Create Figma file~~ → Using Violet Bloom theme directly
   - ~~Define color tokens (NativeWind config)~~ → Completed in tailwind.config.js
   - ~~Create reusable components (Button, Card, Input, Modal)~~ → All created
   - Status: **Completed** - Violet Bloom theme implemented

4. **âœ… Convex Schema:**
   - ~~Define database schema (users, checkIns, userSettings)~~ → Completed
   - ~~Write basic queries/mutations (auth, check-ins, progress)~~ → Completed
   - ❌ Test Convex Dashboard → **Pending**: User needs to run `npx convex dev` in their terminal
   - Status: **Partially Complete** - Schema defined, needs deployment

5. **❌ Developer Accounts Setup:**
   - Create Apple Developer account ($99/year) - **Not needed yet** (Windows/Android focus)
   - Create Google Play Developer account ($25 one-time) - **Pending** for production
   - Configure EAS Build - **Pending** for production builds
   - Status: **Deferred to Beta Phase**

### Current Development Tasks

**Immediate Priority (This Week):**

1. **Run Convex Dev Server**
   - User action required: `npx convex dev` in new terminal
   - Authenticate with Convex account
   - Verify backend deployment

2. **Build Check-In Modal** (Next major feature)
   - Create `app/modal/check-in.tsx`
   - Implement 15-second countdown timer
   - Add three Dropdown components (sensation, body part, emotion)
   - Connect to Convex mutation for saving check-ins
   - Add haptic feedback on submission
   - Test in Expo Go on Android device

3. **Build Authentication Flow**
   - Set up Convex Auth
   - Create signup/login screens
   - Implement biometric authentication toggle
   - Add session management with Expo SecureStore

4. **Build Dashboard Screen**
   - Display welcome message with user's first name
   - Show stats cards (total check-ins, streak, last practice)
   - Add "Check In Now" button → opens modal
   - Show Level 2 progress (if Level 1)

5. **Test on Android Device**
   - Run `npm start` in terminal
   - Scan QR code with Expo Go app
   - Verify Violet Bloom theme renders correctly
   - Test all components (Button, Card, Input, Dropdown)

---

### Development Milestones (12 weeks to MVP)

**âœ… Weeks 1-2:** ~~Project setup + Auth + Convex schema~~
- **Status:** Completed - Project structure, NativeWind, components, Convex schema all done
- **Platform:** Windows 11 development environment configured
- **Theme:** Violet Bloom design system implemented

**← Current Week 3-4:** Dashboard + Check-In modal (Level 1)
- Build check-in modal with 15-second timer
- Create dashboard with stats cards
- Implement Convex Auth integration
- Test on Android via Expo Go

**Weeks 5-6:** History + Settings + Notifications
**Weeks 7-8:** Level progression system + Offline support
**Weeks 9-10:** RevenueCat integration + Paywall + IAP
**Weeks 11-12:** Polishing + Android testing + Bug fixes

---

**End of Document**

*This PRD is a living document and should be updated as product decisions are made and the mobile app evolves.*
