import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// Create a check-in
export const createCheckIn = mutation({
  args: {
    userId: v.id("users"),
    sensation: v.string(),
    bodyPart: v.string(),
    emotion: v.string(),
    note: v.optional(v.string()),
    timezone: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const today = new Date(now).toISOString().split("T")[0];

    // Create the check-in
    const checkInId = await ctx.db.insert("checkIns", {
      userId: args.userId,
      sensation: args.sensation,
      bodyPart: args.bodyPart,
      emotion: args.emotion,
      note: args.note,
      createdAt: now,
      timezone: args.timezone,
    });

    // Update user progress
    const user = await ctx.db.get(args.userId);
    if (user) {
      const lastDate = user.progress.lastCheckinDate;
      const isToday = lastDate === today;
      const isYesterday =
        new Date(lastDate).getTime() ===
        new Date(today).getTime() - 24 * 60 * 60 * 1000;

      await ctx.db.patch(args.userId, {
        progress: {
          consecutiveDays: isYesterday || !lastDate
            ? user.progress.consecutiveDays + (isToday ? 0 : 1)
            : 1,
          totalCheckins: user.progress.totalCheckins + 1,
          todayCheckins: isToday ? user.progress.todayCheckins + 1 : 1,
          lastCheckinDate: today,
          lastProgressCalcAt: now,
        },
      });

      // Check if user should be upgraded to Level 2
      if (user.level === 1) {
        const updatedUser = await ctx.db.get(args.userId);
        if (
          updatedUser &&
          updatedUser.progress.consecutiveDays >= 30 &&
          updatedUser.progress.totalCheckins >= 60
        ) {
          await ctx.db.patch(args.userId, {
            level: 2,
          });
        }
      }
    }

    return checkInId;
  },
});

// Get recent check-ins
export const getCheckIns = query({
  args: {
    userId: v.id("users"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const checkIns = await ctx.db
      .query("checkIns")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(args.limit ?? 50);

    return checkIns;
  },
});

// Get check-ins for a date range
export const getCheckInsByDateRange = query({
  args: {
    userId: v.id("users"),
    startDate: v.number(),
    endDate: v.number(),
  },
  handler: async (ctx, args) => {
    const checkIns = await ctx.db
      .query("checkIns")
      .withIndex("by_user_and_date", (q) =>
        q.eq("userId", args.userId).gte("createdAt", args.startDate).lte("createdAt", args.endDate)
      )
      .collect();

    return checkIns;
  },
});

// Delete a check-in
export const deleteCheckIn = mutation({
  args: { checkInId: v.id("checkIns") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.checkInId);
  },
});
