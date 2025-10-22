import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  boolean,
  integer,
  real,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table - Required for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  username: varchar("username", { length: 50 }).unique().notNull(),
  passwordHash: varchar("password_hash", { length: 255 }), // For email/password login
  profileImageUrl: varchar("profile_image_url"),
  bio: text("bio"),
  location: varchar("location", { length: 100 }),
  website: varchar("website", { length: 255 }),
  instagram: varchar("instagram", { length: 100 }),
  twitter: varchar("twitter", { length: 100 }),
  userType: varchar("user_type", { length: 20 }).notNull().default('regular'), // 'regular' or 'creator'
  creatorProfileId: varchar("creator_profile_id"), // Links to profiles table if user is a creator
  totalSpent: integer("total_spent").default(0).notNull(), // Total money spent on platform (in cents)
  totalGiftsReceived: integer("total_gifts_received").default(0).notNull(), // Total gifts received by creator (in cents) - determines membership tier
  membershipLevel: varchar("membership_level", { length: 20 }).notNull().default('new'), // 'new', 'silver', 'bronze', 'gold', 'platinum', 'diamond', 'exclusive'
  isVerified: boolean("is_verified").default(false).notNull(),
  isAdmin: boolean("is_admin").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Escort profiles table
export const profiles = pgTable("profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ownerUserId: varchar("owner_user_id").references(() => users.id, { onDelete: 'cascade' }), // User who owns this profile
  name: varchar("name", { length: 255 }).notNull(),
  age: integer("age"),
  height: varchar("height", { length: 50 }),
  bodyType: varchar("body_type", { length: 50 }),
  ethnicity: varchar("ethnicity", { length: 100 }),
  hairColor: varchar("hair_color", { length: 50 }),
  eyeColor: varchar("eye_color", { length: 50 }),
  piercings: varchar("piercings", { length: 50 }),
  tattoos: varchar("tattoos", { length: 50 }),
  smokes: varchar("smokes", { length: 50 }),
  drinks: varchar("drinks", { length: 50 }),
  education: varchar("education", { length: 100 }),
  tagline: text("tagline"),
  description: text("description"),
  location: varchar("location", { length: 255 }).notNull(),
  country: varchar("country", { length: 100 }),
  state: varchar("state", { length: 100 }),
  city: varchar("city", { length: 255 }).notNull(),
  imageUrl: text("image_url").notNull(),
  galleryImages: text("gallery_images").array().default(sql`ARRAY[]::text[]`).notNull(),
  blurLockType: varchar("blur_lock_type", { length: 20 }).notNull().default('none'), // 'none', 'everyone', or 'price'
  unlockPrice: integer("unlock_price"), // Price in dollars if blurLockType is 'price'
  availability: varchar("availability", { length: 50 }).notNull().default('unavailable'), // 'available_now', 'available_tonight', 'unavailable'
  availabilitySchedule: text("availability_schedule"), // Detailed schedule/hours
  policy: text("policy"), // Rules, requirements, terms
  isOnline: boolean("is_online").default(false).notNull(),
  isExclusive: boolean("is_exclusive").default(false).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  tags: text("tags").array().default(sql`ARRAY[]::text[]`).notNull(), // ['GFE', 'Dinner', 'Travel', etc.]
  services: jsonb("services").default(sql`'[]'::jsonb`).notNull(), // [{ name: "GF Experience", hourlyRate: 500 }]
  category: varchar("category", { length: 100 }),
  contactInfo: text("contact_info"),
  phoneNumber: varchar("phone_number", { length: 50 }),
  socialMedia: jsonb("social_media").default(sql`'{}'::jsonb`).notNull(), // { twitter: "url", instagram: "url", onlyfans: "url" }
  rating: real("rating").default(0).notNull(),
  reviewCount: integer("review_count").default(0).notNull(),
  viewCount: integer("view_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Profile photos table
export const profilePhotos = pgTable("profile_photos", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  profileId: varchar("profile_id").notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  url: text("url").notNull(),
  caption: text("caption"), // Description/caption for the photo
  isPrimary: boolean("is_primary").default(false).notNull(),
  likeCount: integer("like_count").default(0).notNull(),
  commentCount: integer("comment_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Photo likes table
export const photoLikes = pgTable("photo_likes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  photoId: integer("photo_id").notNull().references(() => profilePhotos.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Photo comments table
export const photoComments = pgTable("photo_comments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  photoId: integer("photo_id").notNull().references(() => profilePhotos.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Reviews table
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Verification requests table
export const verificationRequests = pgTable("verification_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  documentUrl: text("document_url").notNull(),
  status: varchar("status", { length: 50 }).notNull().default('pending'), // 'pending', 'approved', 'rejected'
  rejectionReason: text("rejection_reason"),
  reviewedBy: varchar("reviewed_by").references(() => users.id),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Favorites table
export const favorites = pgTable("favorites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  profileId: varchar("profile_id").notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Stories table - Instagram-style stories
export const stories = pgTable("stories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  mediaUrl: text("media_url").notNull(),
  mediaType: varchar("media_type", { length: 20 }).notNull().default('image'), // 'image' or 'video'
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});

// Follows table - Regular users following creators
export const follows = pgTable("follows", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  profileId: varchar("profile_id").notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Posts table - User posts for feed (Enhanced with service offerings)
export const posts = pgTable("posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  content: text("content").notNull(),
  imageUrl: text("image_url"),
  // Service advertisement fields (optional - only for creator posts advertising services)
  serviceType: varchar("service_type", { length: 100 }), // "Dinner Date", "GFE", "Travel Companion", etc.
  price: integer("price"), // Hourly rate in dollars
  availability: varchar("availability", { length: 50 }), // "Available Now", "Tonight", "This Week", etc.
  location: varchar("location", { length: 255 }), // Service location if different from profile
  duration: varchar("duration", { length: 50 }), // "1 hour", "2 hours", "Overnight", etc.
  // Engagement tracking
  likeCount: integer("like_count").default(0).notNull(),
  commentCount: integer("comment_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Post likes table
export const postLikes = pgTable("post_likes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull().references(() => posts.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Comments table - For post replies and inquiries
export const comments = pgTable("comments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull().references(() => posts.id, { onDelete: 'cascade' }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  content: text("content").notNull(),
  parentCommentId: varchar("parent_comment_id"), // For threaded replies
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Conversations table - Direct message conversations
export const conversations = pgTable("conversations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  participant1Id: varchar("participant1_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  participant2Id: varchar("participant2_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  lastMessageAt: timestamp("last_message_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Messages table - Direct messages between users
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  conversationId: varchar("conversation_id").notNull().references(() => conversations.id, { onDelete: 'cascade' }),
  senderId: varchar("sender_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Profile unlocks table - Track who unlocked which profiles
export const profileUnlocks = pgTable("profile_unlocks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  profileId: varchar("profile_id").notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Gifts table - Track gift purchases and sends (like Twitch bits/subs)
export const gifts = pgTable("gifts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromUserId: varchar("from_user_id").notNull().references(() => users.id, { onDelete: 'cascade' }), // User who sent the gift
  toUserId: varchar("to_user_id").notNull().references(() => users.id, { onDelete: 'cascade' }), // Creator who received the gift
  giftType: varchar("gift_type", { length: 50 }).notNull(), // 'rose', 'diamond', 'yacht', etc.
  amount: integer("amount").notNull(), // Value in cents
  message: text("message"), // Optional message with gift
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Creator applications table - Track applications to become a creator
export const creatorApplications = pgTable("creator_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  why: text("why").notNull(), // Why they want to join
  location: varchar("location", { length: 255 }).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  city: varchar("city", { length: 255 }).notNull(),
  bio: text("bio").notNull(),
  age: integer("age").notNull(),
  services: text("services").array().default(sql`ARRAY[]::text[]`).notNull(), // Tags for services offered
  socialMedia: jsonb("social_media").default(sql`'{}'::jsonb`).notNull(), // { instagram: "url", twitter: "url" }
  documentUrl: text("document_url"), // Optional ID verification
  selfieUrl: text("selfie_url"), // Optional selfie verification
  phoneNumber: varchar("phone_number", { length: 50 }),
  status: varchar("status", { length: 50 }).notNull().default('pending'), // 'pending', 'approved', 'rejected'
  rejectionReason: text("rejection_reason"),
  reviewedBy: varchar("reviewed_by").references(() => users.id),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Analytics events table - Track daily metrics for creators
export const analyticsEvents = pgTable("analytics_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: varchar("profile_id").notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  date: timestamp("date").notNull(), // Date of the event (store as midnight UTC for that day)
  viewCount: integer("view_count").default(0).notNull(), // Views that day
  favoriteCount: integer("favorite_count").default(0).notNull(), // New favorites that day
  giftCount: integer("gift_count").default(0).notNull(), // Gifts received that day
  giftRevenue: integer("gift_revenue").default(0).notNull(), // Revenue from gifts that day (in cents)
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Moderation queue - Content flagged by AI or users for admin review
export const moderationQueue = pgTable("moderation_queue", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contentType: varchar("content_type", { length: 50 }).notNull(), // 'post', 'profile', 'review', 'comment', 'message'
  contentId: varchar("content_id").notNull(), // ID of the flagged content
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }), // Author of flagged content
  reason: varchar("reason", { length: 100 }).notNull(), // 'ai_flagged', 'user_reported', 'manual_review'
  category: varchar("category", { length: 50 }), // 'violence', 'sexual', 'harassment', 'hate', 'spam', etc.
  severity: varchar("severity", { length: 20 }).default('medium').notNull(), // 'low', 'medium', 'high', 'critical'
  aiScore: real("ai_score"), // Confidence score from OpenAI Moderation API (0-1)
  aiResponse: jsonb("ai_response"), // Full response from OpenAI for reference
  content: text("content"), // Snapshot of flagged content for review
  status: varchar("status", { length: 50 }).default('pending').notNull(), // 'pending', 'approved', 'removed', 'warned'
  reviewedBy: varchar("reviewed_by").references(() => users.id),
  reviewedAt: timestamp("reviewed_at"),
  reviewNotes: text("review_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Moderation settings - Configure OpenAI moderation thresholds
export const moderationSettings = pgTable("moderation_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  settingKey: varchar("setting_key", { length: 100 }).unique().notNull(), // 'threshold_sexual', 'threshold_hate', 'auto_remove', etc.
  settingValue: text("setting_value").notNull(), // JSON string or simple value
  description: text("description"),
  updatedBy: varchar("updated_by").references(() => users.id),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Admin actions log - Track all admin actions for accountability
export const adminActions = pgTable("admin_actions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  adminId: varchar("admin_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  action: varchar("action", { length: 100 }).notNull(), // 'suspend_user', 'remove_post', 'approve_profile', etc.
  targetType: varchar("target_type", { length: 50 }), // 'user', 'post', 'profile', 'review', etc.
  targetId: varchar("target_id"), // ID of affected entity
  details: jsonb("details"), // Additional context about the action
  ipAddress: varchar("ip_address", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// User suspensions table - Track suspended users
export const userSuspensions = pgTable("user_suspensions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  reason: text("reason").notNull(),
  suspendedBy: varchar("suspended_by").notNull().references(() => users.id),
  expiresAt: timestamp("expires_at"), // null = permanent ban
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  reviews: many(reviews),
  verificationRequests: many(verificationRequests),
}));

export const profilesRelations = relations(profiles, ({ many }) => ({
  reviews: many(reviews),
  stories: many(stories),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  profile: one(profiles, {
    fields: [reviews.profileId],
    references: [profiles.id],
  }),
  user: one(users, {
    fields: [reviews.userId],
    references: [users.id],
  }),
}));

export const verificationRequestsRelations = relations(verificationRequests, ({ one }) => ({
  user: one(users, {
    fields: [verificationRequests.userId],
    references: [users.id],
  }),
  reviewer: one(users, {
    fields: [verificationRequests.reviewedBy],
    references: [users.id],
  }),
}));

// Types and schemas
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Service type for profiles
export type Service = {
  name: string;
  hourlyRate: number;
};

// Profile types with proper services typing
type ProfileBase = typeof profiles.$inferSelect;
export type Profile = Omit<ProfileBase, 'services'> & {
  services: Service[];
};
export type InsertProfile = typeof profiles.$inferInsert;
export const insertProfileSchema = createInsertSchema(profiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  rating: true,
  reviewCount: true,
});

export type ProfilePhoto = typeof profilePhotos.$inferSelect;
export type InsertProfilePhoto = typeof profilePhotos.$inferInsert;
export const insertProfilePhotoSchema = createInsertSchema(profilePhotos).omit({
  id: true,
  createdAt: true,
  isPrimary: true,
});

export type Review = typeof reviews.$inferSelect;
export type InsertReview = typeof reviews.$inferInsert;
export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
}).extend({
  rating: z.number().min(1).max(5),
  comment: z.string().min(10).max(1000),
});

export type VerificationRequest = typeof verificationRequests.$inferSelect;
export type InsertVerificationRequest = typeof verificationRequests.$inferInsert;
export const insertVerificationRequestSchema = createInsertSchema(verificationRequests).omit({
  id: true,
  createdAt: true,
  status: true,
  rejectionReason: true,
  reviewedBy: true,
  reviewedAt: true,
});

export type Story = typeof stories.$inferSelect;
export type InsertStory = typeof stories.$inferInsert;
export const insertStorySchema = createInsertSchema(stories).omit({
  id: true,
  createdAt: true,
});

export type Follow = typeof follows.$inferSelect;
export type InsertFollow = typeof follows.$inferInsert;

export type Post = typeof posts.$inferSelect;
export type InsertPost = typeof posts.$inferInsert;
export const insertPostSchema = createInsertSchema(posts).omit({
  id: true,
  createdAt: true,
  likeCount: true,
  commentCount: true,
});

export type PostLike = typeof postLikes.$inferSelect;
export type InsertPostLike = typeof postLikes.$inferInsert;

export type Comment = typeof comments.$inferSelect;
export type InsertComment = typeof comments.$inferInsert;
export const insertCommentSchema = createInsertSchema(comments).omit({
  id: true,
  createdAt: true,
});

export type Conversation = typeof conversations.$inferSelect;
export type InsertConversation = typeof conversations.$inferInsert;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;
export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
  isRead: true,
});

export type ProfileUnlock = typeof profileUnlocks.$inferSelect;
export type InsertProfileUnlock = typeof profileUnlocks.$inferInsert;

export type Gift = typeof gifts.$inferSelect;
export type InsertGift = typeof gifts.$inferInsert;
export const insertGiftSchema = createInsertSchema(gifts).omit({
  id: true,
  createdAt: true,
});

export type CreatorApplication = typeof creatorApplications.$inferSelect;
export type InsertCreatorApplication = typeof creatorApplications.$inferInsert;
export const insertCreatorApplicationSchema = createInsertSchema(creatorApplications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  status: true,
  rejectionReason: true,
  reviewedBy: true,
  reviewedAt: true,
}).extend({
  why: z.string().min(20, "Please explain in at least 20 characters"),
  bio: z.string().min(50, "Bio must be at least 50 characters"),
  age: z.number().min(18, "Must be 18 or older"),
  phoneNumber: z.string().optional(),
  documentUrl: z.string().optional(),
  selfieUrl: z.string().optional(),
});

export type AnalyticsEvent = typeof analyticsEvents.$inferSelect;
export type InsertAnalyticsEvent = typeof analyticsEvents.$inferInsert;
export const insertAnalyticsEventSchema = createInsertSchema(analyticsEvents).omit({
  id: true,
  createdAt: true,
});

export type ModerationQueueItem = typeof moderationQueue.$inferSelect;
export type InsertModerationQueueItem = typeof moderationQueue.$inferInsert;
export const insertModerationQueueItemSchema = createInsertSchema(moderationQueue).omit({
  id: true,
  createdAt: true,
  status: true,
  reviewedBy: true,
  reviewedAt: true,
  reviewNotes: true,
});

export type ModerationSetting = typeof moderationSettings.$inferSelect;
export type InsertModerationSetting = typeof moderationSettings.$inferInsert;
export const insertModerationSettingSchema = createInsertSchema(moderationSettings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type AdminAction = typeof adminActions.$inferSelect;
export type InsertAdminAction = typeof adminActions.$inferInsert;
export const insertAdminActionSchema = createInsertSchema(adminActions).omit({
  id: true,
  createdAt: true,
});

export type UserSuspension = typeof userSuspensions.$inferSelect;
export type InsertUserSuspension = typeof userSuspensions.$inferInsert;
export const insertUserSuspensionSchema = createInsertSchema(userSuspensions).omit({
  id: true,
  createdAt: true,
  isActive: true,
});

export type ProfilePhoto = typeof profilePhotos.$inferSelect;
export type InsertProfilePhoto = typeof profilePhotos.$inferInsert;

export type PhotoLike = typeof photoLikes.$inferSelect;
export type InsertPhotoLike = typeof photoLikes.$inferInsert;
export const insertPhotoLikeSchema = createInsertSchema(photoLikes).omit({
  id: true,
  createdAt: true,
});

export type PhotoComment = typeof photoComments.$inferSelect;
export type InsertPhotoComment = typeof photoComments.$inferInsert;
export const insertPhotoCommentSchema = createInsertSchema(photoComments).omit({
  id: true,
  createdAt: true,
});
