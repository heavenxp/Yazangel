// Storage implementation - adapted from javascript_database and javascript_log_in_with_replit blueprints
import {
  users,
  profiles,
  reviews,
  verificationRequests,
  favorites,
  follows,
  posts,
  postLikes,
  comments,
  conversations,
  messages,
  profileUnlocks,
  gifts,
  creatorApplications,
  profilePhotos,
  photoLikes,
  photoComments,
  analyticsEvents,
  moderationQueue,
  moderationSettings,
  adminActions,
  userSuspensions,
  type User,
  type UpsertUser,
  type Profile,
  type InsertProfile,
  type Review,
  type InsertReview,
  type VerificationRequest,
  type InsertVerificationRequest,
  type Follow,
  type Post,
  type InsertPost,
  type PostLike,
  type InsertPostLike,
  type Comment,
  type InsertComment,
  type Conversation,
  type InsertConversation,
  type Message,
  type InsertMessage,
  type Gift,
  type InsertGift,
  type CreatorApplication,
  type InsertCreatorApplication,
  type ProfilePhoto,
  type InsertProfilePhoto,
  type PhotoLike,
  type PhotoComment,
  type InsertPhotoComment,
  type AnalyticsEvent,
  type InsertAnalyticsEvent,
  type ModerationQueueItem,
  type InsertModerationQueueItem,
  type ModerationSetting,
  type InsertModerationSetting,
  type AdminAction,
  type InsertAdminAction,
  type UserSuspension,
  type InsertUserSuspension,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql, gte, lte } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;
  
  // Profile operations
  getAllProfiles(): Promise<Profile[]>;
  getProfile(id: string): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  updateProfile(id: string, profile: Partial<InsertProfile>): Promise<Profile | undefined>;
  
  // Review operations
  getAllReviews(): Promise<Review[]>;
  getProfileReviews(profileId: string): Promise<(Review & { user?: User })[]>;
  getUserReviews(userId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Verification operations
  getUserVerificationRequest(userId: string): Promise<VerificationRequest | undefined>;
  createVerificationRequest(request: InsertVerificationRequest): Promise<VerificationRequest>;
  getAllVerificationRequests(): Promise<(VerificationRequest & { user?: User })[]>;
  updateVerificationRequest(
    id: string,
    data: Partial<VerificationRequest>
  ): Promise<VerificationRequest | undefined>;
  
  // Favorite operations
  addFavorite(userId: string, profileId: string): Promise<void>;
  removeFavorite(userId: string, profileId: string): Promise<void>;
  isFavorite(userId: string, profileId: string): Promise<boolean>;
  getUserFavorites(userId: string): Promise<Profile[]>;
  getProfileFavoritesCount(profileId: string): Promise<number>;
  getProfileFans(profileId: string): Promise<User[]>;
  
  // Follow operations
  followProfile(userId: string, profileId: string): Promise<void>;
  unfollowProfile(userId: string, profileId: string): Promise<void>;
  isFollowing(userId: string, profileId: string): Promise<boolean>;
  getUserFollowing(userId: string): Promise<Profile[]>;
  
  // Post operations
  createPost(post: InsertPost): Promise<Post>;
  getUserPosts(userId: string): Promise<(Post & { user?: User })[]>;
  getFeedPosts(userId: string): Promise<(Post & { user?: User })[]>;
  getPost(id: string): Promise<Post | undefined>;
  deletePost(id: string): Promise<void>;
  likePost(userId: string, postId: string): Promise<void>;
  unlikePost(userId: string, postId: string): Promise<void>;
  isPostLiked(userId: string, postId: string): Promise<boolean>;
  
  // Comment operations
  createComment(comment: InsertComment): Promise<Comment>;
  getPostComments(postId: string): Promise<(Comment & { user?: User })[]>;
  
  // Messaging operations
  createConversation(participant1Id: string, participant2Id: string): Promise<Conversation>;
  getOrCreateConversation(participant1Id: string, participant2Id: string): Promise<Conversation>;
  getUserConversations(userId: string): Promise<(Conversation & { otherUser?: User; lastMessage?: Message })[]>;
  getConversation(id: string): Promise<Conversation | undefined>;
  sendMessage(message: InsertMessage): Promise<Message>;
  getConversationMessages(conversationId: string): Promise<(Message & { sender?: User })[]>;
  markMessagesAsRead(conversationId: string, userId: string): Promise<void>;
  
  // Profile unlock operations
  unlockProfile(userId: string, profileId: string): Promise<void>;
  isProfileUnlocked(userId: string, profileId: string): Promise<boolean>;
  
  // Gift operations
  sendGift(gift: InsertGift): Promise<Gift>;
  getUserGiftsSent(userId: string): Promise<Gift[]>;
  getUserGiftsReceived(userId: string): Promise<Gift[]>;
  
  // Creator application operations
  createCreatorApplication(application: InsertCreatorApplication): Promise<CreatorApplication>;
  getUserCreatorApplication(userId: string): Promise<CreatorApplication | undefined>;
  getAllCreatorApplications(): Promise<(CreatorApplication & { user?: User })[]>;
  updateCreatorApplication(id: string, data: Partial<CreatorApplication>): Promise<CreatorApplication | undefined>;
  
  // Profile photo operations
  getProfilePhotos(profileId: string): Promise<ProfilePhoto[]>;
  getProfilePhoto(id: number): Promise<ProfilePhoto | undefined>;
  addProfilePhoto(photo: InsertProfilePhoto): Promise<ProfilePhoto>;
  deleteProfilePhoto(id: number): Promise<void>;
  setProfilePhotoPrimary(profileId: string, photoId: number): Promise<void>;
  
  // Photo like/comment operations
  likePhoto(userId: string, photoId: number): Promise<void>;
  unlikePhoto(userId: string, photoId: number): Promise<void>;
  isPhotoLiked(userId: string, photoId: number): Promise<boolean>;
  getPhotoLikes(photoId: number): Promise<(PhotoLike & { user?: User })[]>;
  addPhotoComment(comment: InsertPhotoComment): Promise<PhotoComment>;
  getPhotoComments(photoId: number): Promise<(PhotoComment & { user?: User })[]>;
  
  // Analytics operations
  incrementProfileView(profileId: string): Promise<void>;
  recordAnalyticsEvent(event: InsertAnalyticsEvent): Promise<AnalyticsEvent>;
  getAnalyticsData(profileId: string, startDate?: Date, endDate?: Date): Promise<AnalyticsEvent[]>;
  
  // Moderation operations
  createModerationQueueItem(item: InsertModerationQueueItem): Promise<ModerationQueueItem>;
  getModerationQueueItems(status?: string): Promise<(ModerationQueueItem & { user?: User })[]>;
  getModerationQueueItem(id: string): Promise<ModerationQueueItem | undefined>;
  updateModerationQueueItem(id: string, data: Partial<ModerationQueueItem>): Promise<ModerationQueueItem | undefined>;
  deleteModerationQueueItem(id: string): Promise<void>;
  
  // Moderation settings operations
  getModerationSetting(key: string): Promise<ModerationSetting | undefined>;
  getAllModerationSettings(): Promise<ModerationSetting[]>;
  upsertModerationSetting(setting: InsertModerationSetting): Promise<ModerationSetting>;
  
  // Admin action logging
  logAdminAction(action: InsertAdminAction): Promise<AdminAction>;
  getAdminActions(adminId?: string, limit?: number): Promise<(AdminAction & { admin?: User })[]>;
  
  // User suspension operations
  suspendUser(suspension: InsertUserSuspension): Promise<UserSuspension>;
  getUserActiveSuspension(userId: string): Promise<UserSuspension | undefined>;
  getAllSuspensions(): Promise<(UserSuspension & { user?: User; suspendedBy?: User })[]>;
  unsuspendUser(userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Profile operations
  async getAllProfiles(): Promise<Profile[]> {
    return await db.select().from(profiles).orderBy(desc(profiles.createdAt));
  }

  async getProfile(id: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.id, id));
    return profile;
  }

  async createProfile(profileData: InsertProfile): Promise<Profile> {
    const [profile] = await db.insert(profiles).values(profileData).returning();
    return profile;
  }

  async updateProfile(id: string, profileData: Partial<InsertProfile>): Promise<Profile | undefined> {
    const [profile] = await db
      .update(profiles)
      .set({ ...profileData, updatedAt: new Date() })
      .where(eq(profiles.id, id))
      .returning();
    return profile;
  }

  // Review operations
  async getAllReviews(): Promise<Review[]> {
    return await db.select().from(reviews).orderBy(desc(reviews.createdAt));
  }

  async getProfileReviews(profileId: string): Promise<(Review & { user?: User })[]> {
    const results = await db
      .select()
      .from(reviews)
      .leftJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.profileId, profileId))
      .orderBy(desc(reviews.createdAt));

    return results.map(row => ({
      ...row.reviews,
      user: row.users || undefined,
    }));
  }

  async getUserReviews(userId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.userId, userId))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(reviewData: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(reviewData).returning();
    
    // Update profile rating and review count
    const profileReviews = await db
      .select()
      .from(reviews)
      .where(eq(reviews.profileId, reviewData.profileId));
    
    const totalRating = profileReviews.reduce((sum, r) => sum + r.rating, 0);
    const avgRating = totalRating / profileReviews.length;
    
    await db
      .update(profiles)
      .set({
        rating: avgRating,
        reviewCount: profileReviews.length,
        updatedAt: new Date(),
      })
      .where(eq(profiles.id, reviewData.profileId));
    
    return review;
  }

  // Verification operations
  async getUserVerificationRequest(userId: string): Promise<VerificationRequest | undefined> {
    const [request] = await db
      .select()
      .from(verificationRequests)
      .where(eq(verificationRequests.userId, userId))
      .orderBy(desc(verificationRequests.createdAt))
      .limit(1);
    return request;
  }

  async createVerificationRequest(requestData: InsertVerificationRequest): Promise<VerificationRequest> {
    const [request] = await db
      .insert(verificationRequests)
      .values(requestData)
      .returning();
    return request;
  }

  async getAllVerificationRequests(): Promise<(VerificationRequest & { user?: User })[]> {
    const results = await db
      .select()
      .from(verificationRequests)
      .leftJoin(users, eq(verificationRequests.userId, users.id))
      .orderBy(desc(verificationRequests.createdAt));

    return results.map(row => ({
      ...row.verification_requests,
      user: row.users || undefined,
    }));
  }

  async updateVerificationRequest(
    id: string,
    data: Partial<VerificationRequest>
  ): Promise<VerificationRequest | undefined> {
    const [request] = await db
      .update(verificationRequests)
      .set(data)
      .where(eq(verificationRequests.id, id))
      .returning();
    
    // If approved, update user verification status
    if (data.status === 'approved' && request) {
      await db
        .update(users)
        .set({ isVerified: true, updatedAt: new Date() })
        .where(eq(users.id, request.userId));
    }
    
    return request;
  }

  // Favorite operations
  async addFavorite(userId: string, profileId: string): Promise<void> {
    await db.insert(favorites).values({ userId, profileId });
  }

  async removeFavorite(userId: string, profileId: string): Promise<void> {
    await db.delete(favorites).where(
      and(
        eq(favorites.userId, userId),
        eq(favorites.profileId, profileId)
      )
    );
  }

  async isFavorite(userId: string, profileId: string): Promise<boolean> {
    const [result] = await db
      .select()
      .from(favorites)
      .where(
        and(
          eq(favorites.userId, userId),
          eq(favorites.profileId, profileId)
        )
      );
    return !!result;
  }

  async getUserFavorites(userId: string): Promise<Profile[]> {
    const results = await db
      .select()
      .from(favorites)
      .leftJoin(profiles, eq(favorites.profileId, profiles.id))
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.createdAt));

    return results
      .map(row => row.profiles)
      .filter((profile): profile is Profile => profile !== null);
  }

  async getProfileFavoritesCount(profileId: string): Promise<number> {
    const result = await db
      .select({ count: sql<number>`cast(count(*) as integer)` })
      .from(favorites)
      .where(eq(favorites.profileId, profileId));
    
    return result[0]?.count ?? 0;
  }

  async getProfileFans(profileId: string): Promise<User[]> {
    const results = await db
      .select()
      .from(favorites)
      .leftJoin(users, eq(favorites.userId, users.id))
      .where(eq(favorites.profileId, profileId))
      .orderBy(desc(favorites.createdAt));

    return results
      .map(row => row.users)
      .filter((user): user is User => user !== null);
  }

  // Update user
  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Follow operations
  async followProfile(userId: string, profileId: string): Promise<void> {
    await db.insert(follows).values({ userId, profileId });
  }

  async unfollowProfile(userId: string, profileId: string): Promise<void> {
    await db.delete(follows).where(
      and(
        eq(follows.userId, userId),
        eq(follows.profileId, profileId)
      )
    );
  }

  async isFollowing(userId: string, profileId: string): Promise<boolean> {
    const [result] = await db
      .select()
      .from(follows)
      .where(
        and(
          eq(follows.userId, userId),
          eq(follows.profileId, profileId)
        )
      );
    return !!result;
  }

  async getUserFollowing(userId: string): Promise<Profile[]> {
    const results = await db
      .select()
      .from(follows)
      .leftJoin(profiles, eq(follows.profileId, profiles.id))
      .where(eq(follows.userId, userId))
      .orderBy(desc(follows.createdAt));

    return results
      .map(row => row.profiles)
      .filter((profile): profile is Profile => profile !== null);
  }

  // Post operations
  async createPost(postData: InsertPost): Promise<Post> {
    const [post] = await db.insert(posts).values(postData).returning();
    return post;
  }

  async getUserPosts(userId: string): Promise<(Post & { user?: User })[]> {
    const results = await db
      .select()
      .from(posts)
      .leftJoin(users, eq(posts.userId, users.id))
      .where(eq(posts.userId, userId))
      .orderBy(desc(posts.createdAt));

    return results.map(row => ({
      ...row.posts,
      user: row.users || undefined,
    }));
  }

  async getFeedPosts(userId: string): Promise<(Post & { user?: User })[]> {
    // Get posts from users the current user is following
    const followingIds = await db
      .select({ userId: follows.profileId })
      .from(follows)
      .where(eq(follows.userId, userId));

    if (followingIds.length === 0) {
      return [];
    }

    const results = await db
      .select()
      .from(posts)
      .leftJoin(users, eq(posts.userId, users.id))
      .orderBy(desc(posts.createdAt))
      .limit(50);

    return results.map(row => ({
      ...row.posts,
      user: row.users || undefined,
    }));
  }

  async getPost(id: string): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  async deletePost(id: string): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }

  async likePost(userId: string, postId: string): Promise<void> {
    await db.insert(postLikes).values({ userId, postId });
    await db
      .update(posts)
      .set({ likeCount: sql`${posts.likeCount} + 1` })
      .where(eq(posts.id, postId));
  }

  async unlikePost(userId: string, postId: string): Promise<void> {
    await db.delete(postLikes).where(
      and(
        eq(postLikes.userId, userId),
        eq(postLikes.postId, postId)
      )
    );
    await db
      .update(posts)
      .set({ likeCount: sql`${posts.likeCount} - 1` })
      .where(eq(posts.id, postId));
  }

  async isPostLiked(userId: string, postId: string): Promise<boolean> {
    const [result] = await db
      .select()
      .from(postLikes)
      .where(
        and(
          eq(postLikes.userId, userId),
          eq(postLikes.postId, postId)
        )
      );
    return !!result;
  }

  // Comment operations
  async createComment(commentData: InsertComment): Promise<Comment> {
    const [comment] = await db.insert(comments).values(commentData).returning();
    await db
      .update(posts)
      .set({ commentCount: sql`${posts.commentCount} + 1` })
      .where(eq(posts.id, commentData.postId));
    return comment;
  }

  async getPostComments(postId: string): Promise<(Comment & { user?: User })[]> {
    const results = await db
      .select()
      .from(comments)
      .leftJoin(users, eq(comments.userId, users.id))
      .where(eq(comments.postId, postId))
      .orderBy(desc(comments.createdAt));

    return results.map(row => ({
      ...row.comments,
      user: row.users || undefined,
    }));
  }

  // Messaging operations
  async createConversation(participant1Id: string, participant2Id: string): Promise<Conversation> {
    const [conversation] = await db
      .insert(conversations)
      .values({ participant1Id, participant2Id })
      .returning();
    return conversation;
  }

  async getOrCreateConversation(participant1Id: string, participant2Id: string): Promise<Conversation> {
    const [existing] = await db
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.participant1Id, participant1Id),
          eq(conversations.participant2Id, participant2Id)
        )
      );

    if (existing) return existing;

    const [reverse] = await db
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.participant1Id, participant2Id),
          eq(conversations.participant2Id, participant1Id)
        )
      );

    if (reverse) return reverse;

    return this.createConversation(participant1Id, participant2Id);
  }

  async getUserConversations(userId: string): Promise<(Conversation & { otherUser?: User; lastMessage?: Message })[]> {
    const results = await db
      .select()
      .from(conversations)
      .where(
        sql`${conversations.participant1Id} = ${userId} OR ${conversations.participant2Id} = ${userId}`
      )
      .orderBy(desc(conversations.lastMessageAt));

    const enrichedResults = await Promise.all(
      results.map(async (conv) => {
        const otherUserId = conv.participant1Id === userId ? conv.participant2Id : conv.participant1Id;
        const [otherUser] = await db.select().from(users).where(eq(users.id, otherUserId));
        
        const [lastMessage] = await db
          .select()
          .from(messages)
          .where(eq(messages.conversationId, conv.id))
          .orderBy(desc(messages.createdAt))
          .limit(1);

        return {
          ...conv,
          otherUser: otherUser || undefined,
          lastMessage: lastMessage || undefined,
        };
      })
    );

    return enrichedResults;
  }

  async getConversation(id: string): Promise<Conversation | undefined> {
    const [conversation] = await db.select().from(conversations).where(eq(conversations.id, id));
    return conversation;
  }

  async sendMessage(messageData: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(messageData).returning();
    
    await db
      .update(conversations)
      .set({ lastMessageAt: new Date() })
      .where(eq(conversations.id, messageData.conversationId));

    return message;
  }

  async getConversationMessages(conversationId: string): Promise<(Message & { sender?: User })[]> {
    const results = await db
      .select()
      .from(messages)
      .leftJoin(users, eq(messages.senderId, users.id))
      .where(eq(messages.conversationId, conversationId))
      .orderBy(desc(messages.createdAt));

    return results.map(row => ({
      ...row.messages,
      sender: row.users || undefined,
    }));
  }

  async markMessagesAsRead(conversationId: string, userId: string): Promise<void> {
    await db
      .update(messages)
      .set({ isRead: true })
      .where(
        and(
          eq(messages.conversationId, conversationId),
          sql`${messages.senderId} != ${userId}`
        )
      );
  }

  // Profile unlock operations
  async unlockProfile(userId: string, profileId: string): Promise<void> {
    await db.insert(profileUnlocks).values({ userId, profileId });
  }

  async isProfileUnlocked(userId: string, profileId: string): Promise<boolean> {
    const [result] = await db
      .select()
      .from(profileUnlocks)
      .where(
        and(
          eq(profileUnlocks.userId, userId),
          eq(profileUnlocks.profileId, profileId)
        )
      );
    return !!result;
  }

  // Gift operations
  async sendGift(giftData: InsertGift): Promise<Gift> {
    // Insert the gift record
    const [gift] = await db.insert(gifts).values(giftData).returning();
    
    // Update sender's totalSpent
    await db
      .update(users)
      .set({ 
        totalSpent: sql`${users.totalSpent} + ${giftData.amount}`,
        updatedAt: new Date()
      })
      .where(eq(users.id, giftData.fromUserId));
    
    // Update receiver's totalGiftsReceived
    await db
      .update(users)
      .set({ 
        totalGiftsReceived: sql`${users.totalGiftsReceived} + ${giftData.amount}`,
        updatedAt: new Date()
      })
      .where(eq(users.id, giftData.toUserId));
    
    return gift;
  }

  async getUserGiftsSent(userId: string): Promise<Gift[]> {
    return await db
      .select()
      .from(gifts)
      .where(eq(gifts.fromUserId, userId))
      .orderBy(desc(gifts.createdAt));
  }

  async getUserGiftsReceived(userId: string): Promise<Gift[]> {
    return await db
      .select()
      .from(gifts)
      .where(eq(gifts.toUserId, userId))
      .orderBy(desc(gifts.createdAt));
  }

  // Creator application operations
  async createCreatorApplication(applicationData: InsertCreatorApplication): Promise<CreatorApplication> {
    const [application] = await db.insert(creatorApplications).values(applicationData).returning();
    return application;
  }

  async getUserCreatorApplication(userId: string): Promise<CreatorApplication | undefined> {
    const [application] = await db
      .select()
      .from(creatorApplications)
      .where(eq(creatorApplications.userId, userId))
      .orderBy(desc(creatorApplications.createdAt))
      .limit(1);
    return application;
  }

  async getAllCreatorApplications(): Promise<(CreatorApplication & { user?: User })[]> {
    const results = await db
      .select()
      .from(creatorApplications)
      .leftJoin(users, eq(creatorApplications.userId, users.id))
      .orderBy(desc(creatorApplications.createdAt));

    return results.map(row => ({
      ...row.creator_applications,
      user: row.users || undefined,
    }));
  }

  async updateCreatorApplication(id: string, data: Partial<CreatorApplication>): Promise<CreatorApplication | undefined> {
    const [application] = await db
      .update(creatorApplications)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(creatorApplications.id, id))
      .returning();
    return application;
  }
  
  // Profile photo operations
  async getProfilePhotos(profileId: string): Promise<ProfilePhoto[]> {
    return await db
      .select()
      .from(profilePhotos)
      .where(eq(profilePhotos.profileId, profileId))
      .orderBy(desc(profilePhotos.createdAt));
  }
  
  async getProfilePhoto(id: number): Promise<ProfilePhoto | undefined> {
    const [photo] = await db
      .select()
      .from(profilePhotos)
      .where(eq(profilePhotos.id, id));
    return photo;
  }
  
  async addProfilePhoto(photoData: InsertProfilePhoto): Promise<ProfilePhoto> {
    const [photo] = await db.insert(profilePhotos).values(photoData).returning();
    return photo;
  }
  
  async deleteProfilePhoto(id: number): Promise<void> {
    await db.delete(profilePhotos).where(eq(profilePhotos.id, id));
  }
  
  async setProfilePhotoPrimary(profileId: string, photoId: number): Promise<void> {
    // First, get the photo URL
    const photo = await this.getProfilePhoto(photoId);
    if (!photo) {
      throw new Error("Photo not found");
    }
    
    // Unset all photos as primary for this profile
    await db
      .update(profilePhotos)
      .set({ isPrimary: false })
      .where(eq(profilePhotos.profileId, profileId));
    
    // Set the specified photo as primary
    await db
      .update(profilePhotos)
      .set({ isPrimary: true })
      .where(eq(profilePhotos.id, photoId));
    
    // Update the profile's imageUrl to match the primary photo
    await db
      .update(profiles)
      .set({ 
        imageUrl: photo.url,
        updatedAt: new Date()
      })
      .where(eq(profiles.id, profileId));
  }
  
  // Photo like/comment operations
  async likePhoto(userId: string, photoId: number): Promise<void> {
    await db.insert(photoLikes).values({ userId, photoId });
    await db
      .update(profilePhotos)
      .set({ likeCount: sql`${profilePhotos.likeCount} + 1` })
      .where(eq(profilePhotos.id, photoId));
  }
  
  async unlikePhoto(userId: string, photoId: number): Promise<void> {
    await db.delete(photoLikes).where(
      and(
        eq(photoLikes.userId, userId),
        eq(photoLikes.photoId, photoId)
      )
    );
    await db
      .update(profilePhotos)
      .set({ likeCount: sql`${profilePhotos.likeCount} - 1` })
      .where(eq(profilePhotos.id, photoId));
  }
  
  async isPhotoLiked(userId: string, photoId: number): Promise<boolean> {
    const [like] = await db
      .select()
      .from(photoLikes)
      .where(and(
        eq(photoLikes.userId, userId),
        eq(photoLikes.photoId, photoId)
      ));
    return !!like;
  }
  
  async getPhotoLikes(photoId: number): Promise<(PhotoLike & { user?: User })[]> {
    return await db
      .select({
        id: photoLikes.id,
        photoId: photoLikes.photoId,
        userId: photoLikes.userId,
        createdAt: photoLikes.createdAt,
        user: users,
      })
      .from(photoLikes)
      .leftJoin(users, eq(photoLikes.userId, users.id))
      .where(eq(photoLikes.photoId, photoId))
      .orderBy(desc(photoLikes.createdAt));
  }
  
  async addPhotoComment(commentData: InsertPhotoComment): Promise<PhotoComment> {
    const [comment] = await db.insert(photoComments).values(commentData).returning();
    await db
      .update(profilePhotos)
      .set({ commentCount: sql`${profilePhotos.commentCount} + 1` })
      .where(eq(profilePhotos.id, commentData.photoId));
    return comment;
  }
  
  async getPhotoComments(photoId: number): Promise<(PhotoComment & { user?: User })[]> {
    return await db
      .select({
        id: photoComments.id,
        photoId: photoComments.photoId,
        userId: photoComments.userId,
        content: photoComments.content,
        createdAt: photoComments.createdAt,
        user: users,
      })
      .from(photoComments)
      .leftJoin(users, eq(photoComments.userId, users.id))
      .where(eq(photoComments.photoId, photoId))
      .orderBy(desc(photoComments.createdAt));
  }
  
  // Analytics operations
  async incrementProfileView(profileId: string): Promise<void> {
    // Atomically increment the profile's view count
    await db
      .update(profiles)
      .set({ 
        viewCount: sql`${profiles.viewCount} + 1`,
        updatedAt: new Date()
      })
      .where(eq(profiles.id, profileId));
  }
  
  async recordAnalyticsEvent(eventData: InsertAnalyticsEvent): Promise<AnalyticsEvent> {
    const [event] = await db.insert(analyticsEvents).values(eventData).returning();
    return event;
  }
  
  async getAnalyticsData(profileId: string, startDate?: Date, endDate?: Date): Promise<AnalyticsEvent[]> {
    const conditions = [eq(analyticsEvents.profileId, profileId)];
    
    if (startDate) {
      conditions.push(gte(analyticsEvents.date, startDate));
    }
    if (endDate) {
      conditions.push(lte(analyticsEvents.date, endDate));
    }
    
    return await db
      .select()
      .from(analyticsEvents)
      .where(and(...conditions))
      .orderBy(desc(analyticsEvents.date));
  }
  
  // Moderation operations
  async createModerationQueueItem(itemData: InsertModerationQueueItem): Promise<ModerationQueueItem> {
    const [item] = await db.insert(moderationQueue).values(itemData).returning();
    return item;
  }
  
  async getModerationQueueItems(status?: string): Promise<(ModerationQueueItem & { user?: User })[]> {
    const conditions = status ? [eq(moderationQueue.status, status)] : [];
    
    const results = await db
      .select({
        moderationQueue,
        user: users,
      })
      .from(moderationQueue)
      .leftJoin(users, eq(moderationQueue.userId, users.id))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(moderationQueue.createdAt));
    
    return results.map(row => ({
      ...row.moderationQueue,
      user: row.user || undefined,
    }));
  }
  
  async getModerationQueueItem(id: string): Promise<ModerationQueueItem | undefined> {
    const [item] = await db.select().from(moderationQueue).where(eq(moderationQueue.id, id));
    return item;
  }
  
  async updateModerationQueueItem(id: string, data: Partial<ModerationQueueItem>): Promise<ModerationQueueItem | undefined> {
    const [item] = await db
      .update(moderationQueue)
      .set(data)
      .where(eq(moderationQueue.id, id))
      .returning();
    return item;
  }
  
  async deleteModerationQueueItem(id: string): Promise<void> {
    await db.delete(moderationQueue).where(eq(moderationQueue.id, id));
  }
  
  // Moderation settings operations
  async getModerationSetting(key: string): Promise<ModerationSetting | undefined> {
    const [setting] = await db.select().from(moderationSettings).where(eq(moderationSettings.settingKey, key));
    return setting;
  }
  
  async getAllModerationSettings(): Promise<ModerationSetting[]> {
    return await db.select().from(moderationSettings).orderBy(moderationSettings.settingKey);
  }
  
  async upsertModerationSetting(settingData: InsertModerationSetting): Promise<ModerationSetting> {
    const [setting] = await db
      .insert(moderationSettings)
      .values(settingData)
      .onConflictDoUpdate({
        target: moderationSettings.settingKey,
        set: {
          settingValue: settingData.settingValue,
          updatedBy: settingData.updatedBy,
          updatedAt: new Date(),
        },
      })
      .returning();
    return setting;
  }
  
  // Admin action logging
  async logAdminAction(actionData: InsertAdminAction): Promise<AdminAction> {
    const [action] = await db.insert(adminActions).values(actionData).returning();
    return action;
  }
  
  async getAdminActions(adminId?: string, limit: number = 100): Promise<(AdminAction & { admin?: User })[]> {
    const conditions = adminId ? [eq(adminActions.adminId, adminId)] : [];
    
    const results = await db
      .select({
        adminAction: adminActions,
        admin: users,
      })
      .from(adminActions)
      .leftJoin(users, eq(adminActions.adminId, users.id))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(adminActions.createdAt))
      .limit(limit);
    
    return results.map(row => ({
      ...row.adminAction,
      admin: row.admin || undefined,
    }));
  }
  
  // User suspension operations
  async suspendUser(suspensionData: InsertUserSuspension): Promise<UserSuspension> {
    const [suspension] = await db.insert(userSuspensions).values(suspensionData).returning();
    return suspension;
  }
  
  async getUserActiveSuspension(userId: string): Promise<UserSuspension | undefined> {
    const [suspension] = await db
      .select()
      .from(userSuspensions)
      .where(
        and(
          eq(userSuspensions.userId, userId),
          eq(userSuspensions.isActive, true)
        )
      )
      .orderBy(desc(userSuspensions.createdAt))
      .limit(1);
    return suspension;
  }
  
  async getAllSuspensions(): Promise<(UserSuspension & { user?: User; suspendedByUser?: User })[]> {
    const suspendedByUsers = { ...users };
    
    const results = await db
      .select({
        suspension: userSuspensions,
        user: users,
        suspendedByUser: suspendedByUsers,
      })
      .from(userSuspensions)
      .leftJoin(users, eq(userSuspensions.userId, users.id))
      .leftJoin(suspendedByUsers, eq(userSuspensions.suspendedBy, suspendedByUsers.id))
      .orderBy(desc(userSuspensions.createdAt));
    
    return results.map(row => ({
      ...row.suspension,
      user: row.user || undefined,
      suspendedByUser: row.suspendedByUser || undefined,
    }));
  }
  
  async unsuspendUser(userId: string): Promise<void> {
    await db
      .update(userSuspensions)
      .set({ isActive: false })
      .where(
        and(
          eq(userSuspensions.userId, userId),
          eq(userSuspensions.isActive, true)
        )
      );
  }
}

export const storage = new DatabaseStorage();
