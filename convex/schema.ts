import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    timezone: v.string(), // IANA timezone string
    signupDate: v.number(), // Unix timestamp
    level: v.number(), // 1 or 2
    hasActiveSubscription: v.boolean(),
    subscriptionExpiresAt: v.optional(v.number()),
    accessUntil: v.optional(v.number()), // Includes trial + extensions
    progress: v.object({
      consecutiveDays: v.number(),
      totalCheckins: v.number(),
      todayCheckins: v.number(),
      lastCheckinDate: v.string(), // ISO date string
      lastProgressCalcAt: v.number(),
    }),
    redeemedCodes: v.array(v.string()), // Track used promo codes
  }).index("by_email", ["email"]),

  checkIns: defineTable({
    userId: v.id("users"),
    sensation: v.string(),
    bodyPart: v.string(),
    emotion: v.string(),
    note: v.optional(v.string()),
    createdAt: v.number(), // Unix timestamp
    timezone: v.string(),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_date", ["userId", "createdAt"]),

  userSettings: defineTable({
    userId: v.id("users"),
    checksPerDay: v.number(), // 1-5
    spacingMinutes: v.number(), // 30-480
    notificationsEnabled: v.boolean(),
    notificationSound: v.optional(v.string()),
    quietHoursStart: v.optional(v.number()), // Hour (0-23)
    quietHoursEnd: v.optional(v.number()), // Hour (0-23)
  }).index("by_user", ["userId"]),
});
