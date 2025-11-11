import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// Get current user
export const getCurrentUser = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
    return user;
  },
});

// Create new user
export const createUser = mutation({
  args: {
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    timezone: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const trialEnd = now + 30 * 24 * 60 * 60 * 1000; // 30 days

    const userId = await ctx.db.insert("users", {
      email: args.email,
      firstName: args.firstName,
      lastName: args.lastName,
      timezone: args.timezone,
      signupDate: now,
      level: 1,
      hasActiveSubscription: false,
      accessUntil: trialEnd,
      progress: {
        consecutiveDays: 0,
        totalCheckins: 0,
        todayCheckins: 0,
        lastCheckinDate: "",
        lastProgressCalcAt: now,
      },
      redeemedCodes: [],
    });

    // Create default settings
    await ctx.db.insert("userSettings", {
      userId,
      checksPerDay: 1,
      spacingMinutes: 480, // 8 hours
      notificationsEnabled: false,
    });

    return userId;
  },
});

// Get user progress
export const getUserProgress = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    if (!user) return null;

    return {
      level: user.level,
      consecutiveDays: user.progress.consecutiveDays,
      totalCheckins: user.progress.totalCheckins,
      todayCheckins: user.progress.todayCheckins,
      lastCheckinDate: user.progress.lastCheckinDate,
    };
  },
});

// Check Level 2 eligibility
export const checkLevel2Eligibility = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    if (!user) return { eligible: false, criteria: {} };

    const consecutiveDaysMet = user.progress.consecutiveDays >= 30;
    const totalCheckinsMet = user.progress.totalCheckins >= 60;

    // For 2 check-ins per day requirement, check last 30 days
    // This is simplified - in production, you'd need more complex logic
    const twoPerDayMet = user.progress.todayCheckins >= 2;

    return {
      eligible: consecutiveDaysMet && totalCheckinsMet && twoPerDayMet,
      criteria: {
        consecutiveDays: {
          current: user.progress.consecutiveDays,
          required: 30,
          met: consecutiveDaysMet,
        },
        totalCheckins: {
          current: user.progress.totalCheckins,
          required: 60,
          met: totalCheckinsMet,
        },
        twoPerDay: {
          met: twoPerDayMet,
        },
      },
    };
  },
});
