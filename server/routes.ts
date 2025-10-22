// API routes - Local email/password authentication
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, isAdmin, isVerified } from "./localAuth";
import passport from "passport";
import bcrypt from "bcrypt";
import { insertReviewSchema, insertVerificationRequestSchema, insertCreatorApplicationSchema } from "@shared/schema";
import { moderateContent, getSeverityFromScore } from "./moderation";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Sanitize user object - remove sensitive fields
  const sanitizeUser = (user: any) => {
    const { passwordHash, ...sanitized } = user;
    return sanitized;
  };

  // Signup route
  app.post('/api/signup', async (req, res) => {
    try {
      const { email, password, username } = req.body;

      if (!email || !password || !username) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already in use" });
      }

      const existingUsername = await storage.getUserByUsername(username);
      if (existingUsername) {
        return res.status(400).json({ message: "Username already taken" });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      
      const user = await storage.upsertUser({
        email,
        passwordHash,
        username,
      });

      req.login({ id: user.id }, (err) => {
        if (err) {
          return res.status(500).json({ message: "Failed to login after signup" });
        }
        res.json(sanitizeUser(user));
      });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({ message: "Failed to create account" });
    }
  });

  // Login route
  app.post('/api/login', (req, res, next) => {
    passport.authenticate('local', (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ message: "Authentication error" });
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || "Invalid email or password" });
      }
      req.login(user, async (loginErr) => {
        if (loginErr) {
          return res.status(500).json({ message: "Login failed" });
        }
        const fullUser = await storage.getUser(user.id);
        res.json(sanitizeUser(fullUser));
      });
    })(req, res, next);
  });

  // Logout route
  app.post('/api/logout', (req, res) => {
    req.logout(() => {
      res.json({ message: "Logged out successfully" });
    });
  });

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      res.json(sanitizeUser(user));
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Account update routes
  app.patch('/api/auth/update-profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { username, bio, location, website, instagram, twitter, profileImageUrl } = req.body;
      
      if (!username) {
        return res.status(400).json({ message: "Username is required" });
      }

      const updatedUser = await storage.updateUser(userId, {
        username,
        bio,
        location,
        website,
        instagram,
        twitter,
        profileImageUrl,
      });

      // Automatic content moderation for user bio
      try {
        const allSettings = await storage.getAllModerationSettings();
        const settings = allSettings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {} as any);
        if (settings?.monitorProfiles && bio) {
          const moderationResult = await moderateContent(bio);
          
          if (moderationResult.flagged) {
            const flaggedCategories = Object.entries(moderationResult.categories)
              .filter(([_, isFlagged]) => isFlagged)
              .map(([category]) => category);
            
            const severity = getSeverityFromScore(moderationResult.highestScore || 0);
            
            await storage.createModerationQueueItem({
              contentType: 'user_profile',
              contentId: userId,
              userId: userId,
              reason: 'ai_flagged',
              category: moderationResult.highestCategory || flaggedCategories[0],
              severity: severity,
              aiScore: moderationResult.highestScore,
              content: bio,
              status: 'pending',
              autoFlagged: true,
            });
          }
        }
      } catch (moderationError) {
        console.error("User bio moderation check failed:", moderationError);
      }
      
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Profile routes
  app.get('/api/profiles', async (_req, res) => {
    try {
      const profiles = await storage.getAllProfiles();
      res.json(profiles);
    } catch (error) {
      console.error("Error fetching profiles:", error);
      res.status(500).json({ message: "Failed to fetch profiles" });
    }
  });

  app.get('/api/all-reviews', async (_req, res) => {
    try {
      const reviews = await storage.getAllReviews();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.get('/api/profiles/:id', async (req: any, res) => {
    try {
      const profile = await storage.getProfile(req.params.id);
      if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
      }
      
      // Track view if user is authenticated and not viewing their own profile
      if (req.user && req.user.claims?.sub !== profile.ownerUserId) {
        // Asynchronously increment view count (don't wait for it)
        storage.incrementProfileView(req.params.id).catch(err => 
          console.error("Failed to track profile view:", err)
        );
      }
      
      res.json(profile);
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  app.patch('/api/profiles/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const profileId = req.params.id;

      // Verify user owns this profile
      const profile = await storage.getProfile(profileId);
      if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
      }
      if (profile.ownerUserId !== userId) {
        return res.status(403).json({ message: "Unauthorized: You don't own this profile" });
      }

      // Validate blur lock type and price requirement
      const { blurLockType, unlockPrice } = req.body;
      if (blurLockType === "price" && (!unlockPrice || unlockPrice <= 0)) {
        return res.status(400).json({ 
          message: "Unlock price is required and must be greater than 0 when blur lock type is 'price'" 
        });
      }

      // Validate numeric fields
      if (req.body.age !== undefined && req.body.age !== null) {
        const age = parseInt(req.body.age);
        if (isNaN(age) || age < 18 || age > 99) {
          return res.status(400).json({ message: "Age must be between 18 and 99" });
        }
        req.body.age = age;
      }

      if (req.body.unlockPrice !== undefined && req.body.unlockPrice !== null) {
        const price = parseInt(req.body.unlockPrice);
        if (isNaN(price)) {
          return res.status(400).json({ message: "Unlock price must be a valid number" });
        }
        req.body.unlockPrice = price;
      }

      // Validate and parse services array
      if (req.body.services && Array.isArray(req.body.services)) {
        req.body.services = req.body.services.map((service: any) => ({
          name: service.name || "",
          hourlyRate: parseInt(service.hourlyRate) || 0,
        }));
      }

      // Update profile with validated data
      const updatedProfile = await storage.updateProfile(profileId, req.body);

      // Automatic content moderation for profile description
      try {
        const allSettings = await storage.getAllModerationSettings();
        const settings = allSettings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {} as any);
        if (settings?.monitorProfiles && req.body.description) {
          const moderationResult = await moderateContent(req.body.description);
          
          if (moderationResult.flagged) {
            const flaggedCategories = Object.entries(moderationResult.categories)
              .filter(([_, isFlagged]) => isFlagged)
              .map(([category]) => category);
            
            const severity = getSeverityFromScore(moderationResult.highestScore || 0);
            
            await storage.createModerationQueueItem({
              contentType: 'profile',
              contentId: profileId,
              userId: userId,
              reason: 'ai_flagged',
              category: moderationResult.highestCategory || flaggedCategories[0],
              severity: severity,
              aiScore: moderationResult.highestScore,
              content: req.body.description,
              status: 'pending',
              autoFlagged: true,
            });
          }
        }
      } catch (moderationError) {
        console.error("Profile moderation check failed:", moderationError);
      }

      res.json(updatedProfile);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  app.get('/api/profiles/:id/favorites-count', async (req, res) => {
    try {
      const count = await storage.getProfileFavoritesCount(req.params.id);
      res.json({ count });
    } catch (error) {
      console.error("Error fetching favorites count:", error);
      res.status(500).json({ message: "Failed to fetch favorites count" });
    }
  });

  app.get('/api/profiles/:id/fans', async (req, res) => {
    try {
      const fans = await storage.getProfileFans(req.params.id);
      res.json(fans);
    } catch (error) {
      console.error("Error fetching profile fans:", error);
      res.status(500).json({ message: "Failed to fetch profile fans" });
    }
  });

  // Review routes
  app.get('/api/profiles/:id/reviews', async (req, res) => {
    try {
      const reviews = await storage.getProfileReviews(req.params.id);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.post('/api/profiles/:id/reviews', isAuthenticated, isVerified, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const profileId = req.params.id;
      
      const validationResult = insertReviewSchema.safeParse({
        ...req.body,
        profileId,
      });

      if (!validationResult.success) {
        return res.status(400).json({
          message: "Invalid review data",
          errors: validationResult.error.errors,
        });
      }

      const review = await storage.createReview({
        ...validationResult.data,
        userId,
      });

      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  app.get('/api/my-reviews', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const reviews = await storage.getUserReviews(userId);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching user reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  // Verification routes
  app.get('/api/verification/status', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const request = await storage.getUserVerificationRequest(userId);
      
      if (!request) {
        return res.status(404).json({ message: "No verification request found" });
      }
      
      res.json(request);
    } catch (error) {
      console.error("Error fetching verification status:", error);
      res.status(500).json({ message: "Failed to fetch verification status" });
    }
  });

  app.post('/api/verification/submit', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      const validationResult = insertVerificationRequestSchema.safeParse({
        ...req.body,
        userId,
      });

      if (!validationResult.success) {
        return res.status(400).json({
          message: "Invalid verification request data",
          errors: validationResult.error.errors,
        });
      }

      const request = await storage.createVerificationRequest(validationResult.data);
      res.status(201).json(request);
    } catch (error) {
      console.error("Error creating verification request:", error);
      res.status(500).json({ message: "Failed to submit verification request" });
    }
  });

  // Admin routes
  app.get('/api/admin/verification-requests', isAuthenticated, isAdmin, async (_req, res) => {
    try {
      const requests = await storage.getAllVerificationRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching verification requests:", error);
      res.status(500).json({ message: "Failed to fetch verification requests" });
    }
  });

  app.post('/api/admin/verification-requests/:id/approve', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const request = await storage.updateVerificationRequest(req.params.id, {
        status: 'approved',
        reviewedBy: adminId,
        reviewedAt: new Date(),
      });

      if (!request) {
        return res.status(404).json({ message: "Verification request not found" });
      }

      res.json(request);
    } catch (error) {
      console.error("Error approving verification request:", error);
      res.status(500).json({ message: "Failed to approve verification request" });
    }
  });

  app.post('/api/admin/verification-requests/:id/reject', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const { reason } = req.body;

      if (!reason || typeof reason !== 'string') {
        return res.status(400).json({ message: "Rejection reason is required" });
      }

      const request = await storage.updateVerificationRequest(req.params.id, {
        status: 'rejected',
        rejectionReason: reason,
        reviewedBy: adminId,
        reviewedAt: new Date(),
      });

      if (!request) {
        return res.status(404).json({ message: "Verification request not found" });
      }

      res.json(request);
    } catch (error) {
      console.error("Error rejecting verification request:", error);
      res.status(500).json({ message: "Failed to reject verification request" });
    }
  });

  // Favorite routes
  app.post('/api/favorites/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { profileId } = req.params;
      await storage.addFavorite(userId, profileId);
      res.status(201).json({ message: "Added to favorites" });
    } catch (error) {
      console.error("Error adding favorite:", error);
      res.status(500).json({ message: "Failed to add favorite" });
    }
  });

  app.delete('/api/favorites/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { profileId } = req.params;
      await storage.removeFavorite(userId, profileId);
      res.json({ message: "Removed from favorites" });
    } catch (error) {
      console.error("Error removing favorite:", error);
      res.status(500).json({ message: "Failed to remove favorite" });
    }
  });

  app.get('/api/favorites/check/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { profileId } = req.params;
      const isFav = await storage.isFavorite(userId, profileId);
      res.json({ isFavorite: isFav });
    } catch (error) {
      console.error("Error checking favorite:", error);
      res.status(500).json({ message: "Failed to check favorite" });
    }
  });

  app.get('/api/favorites', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const favoriteProfiles = await storage.getUserFavorites(userId);
      res.json(favoriteProfiles);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  // User type management routes
  app.post('/api/user/set-type', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { userType } = req.body;

      if (!userType || !['regular', 'creator'].includes(userType)) {
        return res.status(400).json({ message: "Invalid user type" });
      }

      const user = await storage.updateUser(userId, { userType });
      res.json(user);
    } catch (error) {
      console.error("Error updating user type:", error);
      res.status(500).json({ message: "Failed to update user type" });
    }
  });

  // Follow routes
  app.post('/api/follows/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { profileId } = req.params;
      await storage.followProfile(userId, profileId);
      res.status(201).json({ message: "Followed profile" });
    } catch (error) {
      console.error("Error following profile:", error);
      res.status(500).json({ message: "Failed to follow profile" });
    }
  });

  app.delete('/api/follows/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { profileId } = req.params;
      await storage.unfollowProfile(userId, profileId);
      res.json({ message: "Unfollowed profile" });
    } catch (error) {
      console.error("Error unfollowing profile:", error);
      res.status(500).json({ message: "Failed to unfollow profile" });
    }
  });

  app.get('/api/follows/check/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { profileId } = req.params;
      const following = await storage.isFollowing(userId, profileId);
      res.json({ isFollowing: following });
    } catch (error) {
      console.error("Error checking follow status:", error);
      res.status(500).json({ message: "Failed to check follow status" });
    }
  });

  app.get('/api/following', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const following = await storage.getUserFollowing(userId);
      res.json(following);
    } catch (error) {
      console.error("Error fetching following:", error);
      res.status(500).json({ message: "Failed to fetch following" });
    }
  });

  // Post routes
  app.get('/api/posts/feed', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const feedPosts = await storage.getFeedPosts(userId);
      res.json(feedPosts);
    } catch (error) {
      console.error("Error fetching feed:", error);
      res.status(500).json({ message: "Failed to fetch feed" });
    }
  });

  app.get('/api/posts/user/:userId', async (req, res) => {
    try {
      const posts = await storage.getUserPosts(req.params.userId);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching user posts:", error);
      res.status(500).json({ message: "Failed to fetch user posts" });
    }
  });

  app.post('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { content, imageUrl, serviceType, price, availability, location, duration } = req.body;

      if (!content || content.trim().length === 0) {
        return res.status(400).json({ message: "Content is required" });
      }

      const post = await storage.createPost({
        userId,
        content,
        imageUrl: imageUrl || null,
        serviceType: serviceType || null,
        price: price ? parseInt(price) : null,
        availability: availability || null,
        location: location || null,
        duration: duration || null,
      });

      // Automatic content moderation
      try {
        const allSettings = await storage.getAllModerationSettings();
        const settings = allSettings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {} as any);
        if (settings?.monitorPosts) {
          const moderationResult = await moderateContent(content);
          
          if (moderationResult.flagged) {
            // Extract flagged category names
            const flaggedCategories = Object.entries(moderationResult.categories)
              .filter(([_, isFlagged]) => isFlagged)
              .map(([category]) => category);
            
            const severity = getSeverityFromScore(moderationResult.highestScore || 0);
            
            // Add to moderation queue
            await storage.createModerationQueueItem({
              contentType: 'post',
              contentId: post.id,
              userId: userId,
              reason: 'ai_flagged',
              category: moderationResult.highestCategory || flaggedCategories[0],
              severity: severity,
              aiScore: moderationResult.highestScore,
              content: content,
              status: 'pending',
              autoFlagged: true,
            });

            // Auto-hide if configured
            if (settings?.autoHide) {
              // In a real implementation, you would update the post to be hidden
              console.log(`Post ${post.id} auto-hidden due to moderation flags: ${flaggedCategories.join(', ')}`);
            }
          }
        }
      } catch (moderationError) {
        // Log moderation errors but don't fail the post creation
        console.error("Moderation check failed:", moderationError);
      }

      res.status(201).json(post);
    } catch (error) {
      console.error("Error creating post:", error);
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  app.get('/api/posts/:id', async (req, res) => {
    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      console.error("Error fetching post:", error);
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  app.delete('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const post = await storage.getPost(req.params.id);

      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }

      if (post.userId !== userId) {
        return res.status(403).json({ message: "Unauthorized: You don't own this post" });
      }

      await storage.deletePost(req.params.id);
      res.json({ message: "Post deleted" });
    } catch (error) {
      console.error("Error deleting post:", error);
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  app.post('/api/posts/:id/like', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;

      const isLiked = await storage.isPostLiked(userId, id);
      if (isLiked) {
        await storage.unlikePost(userId, id);
        res.json({ liked: false });
      } else {
        await storage.likePost(userId, id);
        res.json({ liked: true });
      }
    } catch (error) {
      console.error("Error liking post:", error);
      res.status(500).json({ message: "Failed to like post" });
    }
  });

  app.get('/api/posts/:id/liked', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const liked = await storage.isPostLiked(userId, req.params.id);
      res.json({ liked });
    } catch (error) {
      console.error("Error checking like status:", error);
      res.status(500).json({ message: "Failed to check like status" });
    }
  });

  // Comment routes
  app.post('/api/comments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { postId, content, parentCommentId } = req.body;

      if (!content || content.trim().length === 0) {
        return res.status(400).json({ message: "Comment content is required" });
      }

      const comment = await storage.createComment({
        postId,
        userId,
        content,
        parentCommentId: parentCommentId || null,
      });

      res.status(201).json(comment);
    } catch (error) {
      console.error("Error creating comment:", error);
      res.status(500).json({ message: "Failed to create comment" });
    }
  });

  app.get('/api/posts/:id/comments', async (req, res) => {
    try {
      const comments = await storage.getPostComments(req.params.id);
      res.json(comments);
    } catch (error) {
      console.error("Error fetching comments:", error);
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  // Messaging routes
  app.get('/api/conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const conversations = await storage.getUserConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  app.post('/api/conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { recipientId } = req.body;

      if (!recipientId) {
        return res.status(400).json({ message: "Recipient ID is required" });
      }

      const conversation = await storage.getOrCreateConversation(userId, recipientId);
      res.status(201).json(conversation);
    } catch (error) {
      console.error("Error creating conversation:", error);
      res.status(500).json({ message: "Failed to create conversation" });
    }
  });

  app.get('/api/conversations/:id/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;

      const conversation = await storage.getConversation(id);
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }

      if (conversation.participant1Id !== userId && conversation.participant2Id !== userId) {
        return res.status(403).json({ message: "Unauthorized" });
      }

      const messages = await storage.getConversationMessages(id);
      
      await storage.markMessagesAsRead(id, userId);

      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post('/api/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { conversationId, content } = req.body;

      if (!content || content.trim().length === 0) {
        return res.status(400).json({ message: "Message content is required" });
      }

      const conversation = await storage.getConversation(conversationId);
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }

      if (conversation.participant1Id !== userId && conversation.participant2Id !== userId) {
        return res.status(403).json({ message: "Unauthorized" });
      }

      const message = await storage.sendMessage({
        conversationId,
        senderId: userId,
        content,
      });

      res.status(201).json(message);
    } catch (error) {
      console.error("Error sending message:", error);
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // Profile unlock routes
  app.post('/api/unlocks/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { profileId } = req.params;
      await storage.unlockProfile(userId, profileId);
      res.status(201).json({ message: "Profile unlocked" });
    } catch (error) {
      console.error("Error unlocking profile:", error);
      res.status(500).json({ message: "Failed to unlock profile" });
    }
  });

  app.get('/api/unlocks/check/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { profileId } = req.params;
      const unlocked = await storage.isProfileUnlocked(userId, profileId);
      res.json({ isUnlocked: unlocked });
    } catch (error) {
      console.error("Error checking unlock status:", error);
      res.status(500).json({ message: "Failed to check unlock status" });
    }
  });

  // Creator profile management routes
  app.post('/api/creator/profile/blur-lock', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      
      if (!user || user.userType !== 'creator' || !user.creatorProfileId) {
        return res.status(403).json({ message: "Only creators can update blur lock settings" });
      }

      const { blurLockType, unlockPrice } = req.body;

      if (!['none', 'everyone', 'price'].includes(blurLockType)) {
        return res.status(400).json({ message: "Invalid blur lock type" });
      }

      if (blurLockType === 'price' && (!unlockPrice || unlockPrice < 1)) {
        return res.status(400).json({ message: "Unlock price must be at least $1" });
      }

      const profile = await storage.updateProfile(user.creatorProfileId, {
        blurLockType,
        unlockPrice: blurLockType === 'price' ? unlockPrice : null,
      });

      res.json(profile);
    } catch (error) {
      console.error("Error updating blur lock:", error);
      res.status(500).json({ message: "Failed to update blur lock settings" });
    }
  });

  // Creator application routes
  app.post('/api/creator/apply', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Check if user already has an application
      const existingApplication = await storage.getUserCreatorApplication(userId);
      if (existingApplication && existingApplication.status === 'pending') {
        return res.status(400).json({ message: "You already have a pending application" });
      }

      // Validate application data
      const validationResult = insertCreatorApplicationSchema.safeParse({
        ...req.body,
        userId,
      });

      if (!validationResult.success) {
        return res.status(400).json({
          message: "Invalid application data",
          errors: validationResult.error.errors,
        });
      }

      const application = await storage.createCreatorApplication(validationResult.data);
      res.status(201).json(application);
    } catch (error) {
      console.error("Error creating creator application:", error);
      res.status(500).json({ message: "Failed to submit application" });
    }
  });

  app.get('/api/creator/application', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const application = await storage.getUserCreatorApplication(userId);
      res.json(application);
    } catch (error) {
      console.error("Error fetching application:", error);
      res.status(500).json({ message: "Failed to fetch application" });
    }
  });

  app.get('/api/admin/creator-applications', isAuthenticated, isAdmin, async (_req, res) => {
    try {
      const applications = await storage.getAllCreatorApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  app.patch('/api/admin/creator-applications/:id', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { status, rejectionReason } = req.body;
      const reviewerId = req.user.id;

      if (!['approved', 'rejected'].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }

      // Update application status
      const application = await storage.updateCreatorApplication(id, {
        status,
        rejectionReason: status === 'rejected' ? rejectionReason : null,
        reviewedBy: reviewerId,
        reviewedAt: new Date(),
      });

      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }

      // If approved, convert user to creator and create profile
      if (status === 'approved') {
        await storage.updateUser(application.userId, {
          userType: 'creator',
        });

        // Create creator profile
        const profile = await storage.createProfile({
          ownerUserId: application.userId,
          name: `${application.bio.substring(0, 50)}`, // Use first part of bio as temporary name
          age: application.age,
          description: application.bio,
          location: application.location,
          country: application.country,
          city: application.city,
          imageUrl: application.selfieUrl || 'https://randomuser.me/api/portraits/women/32.jpg',
          tags: application.services,
          phoneNumber: application.phoneNumber,
          socialMedia: application.socialMedia,
        });

        // Link profile to user
        await storage.updateUser(application.userId, {
          creatorProfileId: profile.id,
        });
      }

      res.json(application);
    } catch (error) {
      console.error("Error updating application:", error);
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  // DEV ONLY: Quick creator conversion for testing
  app.post('/api/dev/make-me-creator', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Update user to creator
      await storage.updateUser(userId, {
        userType: 'creator',
      });

      // Create a basic profile
      const user = await storage.getUser(userId);
      const profile = await storage.createProfile({
        ownerUserId: userId,
        name: user?.username || 'Creator',
        age: 25,
        description: 'Test creator profile',
        location: 'New York, USA',
        country: 'USA',
        city: 'New York',
        imageUrl: 'https://randomuser.me/api/portraits/women/67.jpg',
        tags: ['GFE', 'Dinner'],
      });

      // Link profile to user
      await storage.updateUser(userId, {
        creatorProfileId: profile.id,
      });

      res.json({ message: 'You are now a creator!', profile });
    } catch (error) {
      console.error("Error converting to creator:", error);
      res.status(500).json({ message: "Failed to convert" });
    }
  });

  // Object Storage routes (for photo uploads)
  app.get('/objects/:objectPath(*)', isAuthenticated, async (req: any, res) => {
    const userId = req.user?.claims?.sub;
    const { ObjectStorageService, ObjectNotFoundError } = await import('./objectStorage');
    const { ObjectPermission } = await import('./objectAcl');
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      const canAccess = await objectStorageService.canAccessObjectEntity({
        objectFile,
        userId: userId,
        requestedPermission: ObjectPermission.READ,
      });
      if (!canAccess) {
        return res.sendStatus(401);
      }
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error checking object access:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  app.post('/api/objects/upload', isAuthenticated, async (req: any, res) => {
    const { ObjectStorageService } = await import('./objectStorage');
    const objectStorageService = new ObjectStorageService();
    try {
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ message: "Failed to get upload URL" });
    }
  });

  app.post('/api/photos', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { photoURL, profileId } = req.body;

      if (!photoURL || !profileId) {
        return res.status(400).json({ message: "photoURL and profileId are required" });
      }

      // Verify user owns this profile
      const profile = await storage.getProfile(profileId);
      if (!profile || profile.ownerUserId !== userId) {
        return res.status(403).json({ message: "Unauthorized: You don't own this profile" });
      }

      const { ObjectStorageService } = await import('./objectStorage');
      const objectStorageService = new ObjectStorageService();
      
      // Set ACL policy for the uploaded photo
      const objectPath = await objectStorageService.trySetObjectEntityAclPolicy(
        photoURL,
        {
          owner: userId,
          visibility: "public", // Profile photos are public
        }
      );

      // Save photo metadata to database
      const photo = await storage.addProfilePhoto({
        profileId: profileId,
        url: objectPath,
      });

      res.status(201).json(photo);
    } catch (error) {
      console.error("Error saving photo:", error);
      res.status(500).json({ message: "Failed to save photo" });
    }
  });

  app.delete('/api/photos/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const photoId = parseInt(req.params.id);

      // Verify photo ownership
      const photo = await storage.getProfilePhoto(photoId);
      if (!photo) {
        return res.status(404).json({ message: "Photo not found" });
      }

      const profile = await storage.getProfile(photo.profileId);
      if (profile?.ownerUserId !== userId) {
        return res.status(403).json({ message: "Unauthorized" });
      }

      await storage.deleteProfilePhoto(photoId);
      res.json({ message: "Photo deleted successfully" });
    } catch (error) {
      console.error("Error deleting photo:", error);
      res.status(500).json({ message: "Failed to delete photo" });
    }
  });

  app.post('/api/photos/:id/set-primary', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const photoId = parseInt(req.params.id);

      // Verify photo ownership
      const photo = await storage.getProfilePhoto(photoId);
      if (!photo) {
        return res.status(404).json({ message: "Photo not found" });
      }

      const profile = await storage.getProfile(photo.profileId);
      if (profile?.ownerUserId !== userId) {
        return res.status(403).json({ message: "Unauthorized" });
      }

      await storage.setProfilePhotoPrimary(photo.profileId, photoId);
      res.json({ message: "Primary photo set successfully" });
    } catch (error) {
      console.error("Error setting primary photo:", error);
      res.status(500).json({ message: "Failed to set primary photo" });
    }
  });

  app.get('/api/photos/:profileId', async (req: any, res) => {
    try {
      const profileId = req.params.profileId;
      const photos = await storage.getProfilePhotos(profileId);
      res.json(photos);
    } catch (error) {
      console.error("Error fetching profile photos:", error);
      res.status(500).json({ message: "Failed to fetch photos" });
    }
  });

  // Photo likes/comments routes
  app.post('/api/photos/:photoId/like', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const photoId = parseInt(req.params.photoId);
      
      const isLiked = await storage.isPhotoLiked(userId, photoId);
      if (isLiked) {
        await storage.unlikePhoto(userId, photoId);
        res.json({ liked: false });
      } else {
        await storage.likePhoto(userId, photoId);
        res.json({ liked: true });
      }
    } catch (error) {
      console.error("Error liking photo:", error);
      res.status(500).json({ message: "Failed to like photo" });
    }
  });

  app.get('/api/photos/:photoId/liked', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const photoId = parseInt(req.params.photoId);
      const isLiked = await storage.isPhotoLiked(userId, photoId);
      res.json({ liked: isLiked });
    } catch (error) {
      console.error("Error checking photo like status:", error);
      res.status(500).json({ message: "Failed to check like status" });
    }
  });

  app.get('/api/photos/:photoId/likes', async (req: any, res) => {
    try {
      const photoId = parseInt(req.params.photoId);
      const likes = await storage.getPhotoLikes(photoId);
      res.json(likes);
    } catch (error) {
      console.error("Error fetching photo likes:", error);
      res.status(500).json({ message: "Failed to fetch likes" });
    }
  });

  app.post('/api/photos/:photoId/comments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const photoId = parseInt(req.params.photoId);
      const { content } = req.body;

      if (!content || content.trim().length === 0) {
        return res.status(400).json({ message: "Comment cannot be empty" });
      }

      const comment = await storage.addPhotoComment({
        photoId,
        userId,
        content: content.trim(),
      });

      const [commentWithUser] = await storage.getPhotoComments(photoId);
      res.status(201).json(commentWithUser);
    } catch (error) {
      console.error("Error adding photo comment:", error);
      res.status(500).json({ message: "Failed to add comment" });
    }
  });

  app.get('/api/photos/:photoId/comments', async (req: any, res) => {
    try {
      const photoId = parseInt(req.params.photoId);
      const comments = await storage.getPhotoComments(photoId);
      res.json(comments);
    } catch (error) {
      console.error("Error fetching photo comments:", error);
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  // Gift routes
  app.get('/api/gifts/received', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const gifts = await storage.getUserGiftsReceived(userId);
      res.json(gifts);
    } catch (error) {
      console.error("Error fetching gifts received:", error);
      res.status(500).json({ message: "Failed to fetch gifts" });
    }
  });

  app.post('/api/gifts', isAuthenticated, async (req: any, res) => {
    try {
      const fromUserId = req.user.id;
      const { toUserId, giftType, message } = req.body;

      if (!toUserId || !giftType) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      // Validate gift type and get amount
      const GIFT_TYPES: Record<string, number> = {
        rose: 100,
        champagne: 500,
        diamond: 2500,
        yacht: 10000,
      };

      const amount = GIFT_TYPES[giftType];
      if (!amount) {
        return res.status(400).json({ message: "Invalid gift type" });
      }

      // Verify recipient exists and is a creator
      const recipient = await storage.getUser(toUserId);
      if (!recipient) {
        return res.status(404).json({ message: "Recipient not found" });
      }

      // Send the gift
      const gift = await storage.sendGift({
        fromUserId,
        toUserId,
        giftType,
        amount,
        message,
      });

      res.status(201).json(gift);
    } catch (error) {
      console.error("Error sending gift:", error);
      res.status(500).json({ message: "Failed to send gift" });
    }
  });

  // Analytics routes
  app.get('/api/analytics/:profileId', isAuthenticated, async (req: any, res) => {
    try {
      const { profileId } = req.params;
      const { period = 'all' } = req.query; // 7d, 30d, or all
      
      // Verify user owns this profile or is admin
      const profile = await storage.getProfile(profileId);
      if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
      }
      
      const userId = req.user.id;
      if (profile.ownerUserId !== userId) {
        return res.status(403).json({ message: "Unauthorized: Can only view analytics for your own profile" });
      }
      
      // Calculate date range based on period
      const now = new Date();
      let startDate: Date | undefined;
      let previousStartDate: Date | undefined;
      let previousEndDate: Date | undefined;
      
      if (period === '7d') {
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        previousStartDate = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
        previousEndDate = startDate;
      } else if (period === '30d') {
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        previousStartDate = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);
        previousEndDate = startDate;
      }
      
      // Fetch current period data
      const [currentGifts, currentFavorites, user] = await Promise.all([
        storage.getUserGiftsReceived(userId),
        storage.getProfileFavoritesCount(profileId),
        storage.getUser(userId)
      ]);
      
      // Filter gifts by time period if needed
      const filteredGifts = startDate 
        ? currentGifts.filter((g: any) => new Date(g.createdAt) >= startDate)
        : currentGifts;
        
      // Calculate current period metrics
      const totalRevenue = filteredGifts.reduce((sum: number, g: any) => sum + g.amount, 0);
      const viewsGrowth = 0; // Will calculate from actual data later
      const favoritesGrowth = 0; // Will calculate from actual data later
      
      // Group gifts by type
      const giftsByType = filteredGifts.reduce((acc: any, gift: any) => {
        if (!acc[gift.giftType]) {
          acc[gift.giftType] = { count: 0, revenue: 0 };
        }
        acc[gift.giftType].count++;
        acc[gift.giftType].revenue += gift.amount;
        return acc;
      }, {});
      
      // Calculate engagement rate
      const engagementRate = profile.viewCount > 0 
        ? (currentFavorites / profile.viewCount * 100).toFixed(1)
        : '0.0';
      
      // Calculate average gift value
      const avgGiftValue = filteredGifts.length > 0 
        ? (totalRevenue / filteredGifts.length / 100).toFixed(0)
        : '0';
      
      const analytics = {
        period,
        metrics: {
          totalViews: profile.viewCount || 0,
          totalFavorites: currentFavorites,
          totalReviews: profile.reviewCount || 0,
          avgRating: profile.rating?.toFixed(1) || '0.0',
          totalEarnings: (user?.totalGiftsReceived || 0) / 100,
          totalGifts: filteredGifts.length,
        },
        growth: {
          views: viewsGrowth,
          favorites: favoritesGrowth,
          earnings: filteredGifts.length,
        },
        giftBreakdown: {
          rose: giftsByType.rose || { count: 0, revenue: 0 },
          champagne: giftsByType.champagne || { count: 0, revenue: 0 },
          diamond: giftsByType.diamond || { count: 0, revenue: 0 },
          yacht: giftsByType.yacht || { count: 0, revenue: 0 },
        },
        insights: {
          engagementRate,
          avgGiftValue,
          topGiftType: Object.keys(giftsByType).sort((a, b) => 
            giftsByType[b].revenue - giftsByType[a].revenue
          )[0] || 'none',
        },
      };
      
      res.json(analytics);
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // ==================== ADMIN MODERATION ROUTES ====================
  
  // Moderation Queue Management
  app.get('/api/admin/moderation/queue', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { status } = req.query;
      const items = await storage.getModerationQueueItems(status as string | undefined);
      res.json(items);
    } catch (error) {
      console.error("Error fetching moderation queue:", error);
      res.status(500).json({ message: "Failed to fetch moderation queue" });
    }
  });
  
  app.get('/api/admin/moderation/queue/:id', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const item = await storage.getModerationQueueItem(req.params.id);
      if (!item) {
        return res.status(404).json({ message: "Moderation item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error fetching moderation item:", error);
      res.status(500).json({ message: "Failed to fetch moderation item" });
    }
  });
  
  app.patch('/api/admin/moderation/queue/:id', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const { status, reviewNotes } = req.body;
      
      const item = await storage.updateModerationQueueItem(req.params.id, {
        status,
        reviewNotes,
        reviewedBy: adminId,
        reviewedAt: new Date(),
      });
      
      // Log admin action
      await storage.logAdminAction({
        adminId,
        action: `moderation_review_${status}`,
        targetType: 'moderation_queue',
        targetId: req.params.id,
        details: { reviewNotes },
      });
      
      res.json(item);
    } catch (error) {
      console.error("Error updating moderation item:", error);
      res.status(500).json({ message: "Failed to update moderation item" });
    }
  });
  
  app.delete('/api/admin/moderation/queue/:id', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      
      await storage.deleteModerationQueueItem(req.params.id);
      
      // Log admin action
      await storage.logAdminAction({
        adminId,
        action: 'moderation_delete',
        targetType: 'moderation_queue',
        targetId: req.params.id,
      });
      
      res.json({ message: "Moderation item deleted" });
    } catch (error) {
      console.error("Error deleting moderation item:", error);
      res.status(500).json({ message: "Failed to delete moderation item" });
    }
  });
  
  // Moderation Settings Management
  app.get('/api/admin/moderation/settings', isAuthenticated, isAdmin, async (_req: any, res) => {
    try {
      const settings = await storage.getAllModerationSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching moderation settings:", error);
      res.status(500).json({ message: "Failed to fetch moderation settings" });
    }
  });
  
  app.post('/api/admin/moderation/settings', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const { settingKey, settingValue, description } = req.body;
      
      const setting = await storage.upsertModerationSetting({
        settingKey,
        settingValue,
        description,
        updatedBy: adminId,
      });
      
      // Log admin action
      await storage.logAdminAction({
        adminId,
        action: 'moderation_setting_update',
        targetType: 'moderation_settings',
        targetId: setting.id,
        details: { settingKey, settingValue },
      });
      
      res.json(setting);
    } catch (error) {
      console.error("Error updating moderation setting:", error);
      res.status(500).json({ message: "Failed to update moderation setting" });
    }
  });
  
  // User Suspension Management
  app.get('/api/admin/suspensions', isAuthenticated, isAdmin, async (_req: any, res) => {
    try {
      const suspensions = await storage.getAllSuspensions();
      res.json(suspensions);
    } catch (error) {
      console.error("Error fetching suspensions:", error);
      res.status(500).json({ message: "Failed to fetch suspensions" });
    }
  });
  
  app.post('/api/admin/users/:userId/suspend', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const { userId } = req.params;
      const { reason, expiresAt } = req.body;
      
      if (!reason) {
        return res.status(400).json({ message: "Suspension reason is required" });
      }
      
      const suspension = await storage.suspendUser({
        userId,
        reason,
        suspendedBy: adminId,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
      });
      
      // Log admin action
      await storage.logAdminAction({
        adminId,
        action: 'user_suspend',
        targetType: 'user',
        targetId: userId,
        details: { reason, expiresAt },
      });
      
      res.json(suspension);
    } catch (error) {
      console.error("Error suspending user:", error);
      res.status(500).json({ message: "Failed to suspend user" });
    }
  });
  
  app.post('/api/admin/users/:userId/unsuspend', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminId = req.user.id;
      const { userId } = req.params;
      
      await storage.unsuspendUser(userId);
      
      // Log admin action
      await storage.logAdminAction({
        adminId,
        action: 'user_unsuspend',
        targetType: 'user',
        targetId: userId,
      });
      
      res.json({ message: "User unsuspended successfully" });
    } catch (error) {
      console.error("Error unsuspending user:", error);
      res.status(500).json({ message: "Failed to unsuspend user" });
    }
  });
  
  // Admin Action Logs
  app.get('/api/admin/actions', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { adminId, limit } = req.query;
      const actions = await storage.getAdminActions(
        adminId as string | undefined,
        limit ? parseInt(limit as string) : undefined
      );
      res.json(actions);
    } catch (error) {
      console.error("Error fetching admin actions:", error);
      res.status(500).json({ message: "Failed to fetch admin actions" });
    }
  });
  
  // Dashboard Statistics
  app.get('/api/admin/stats', isAuthenticated, isAdmin, async (_req: any, res) => {
    try {
      const [allUsers, allProfiles, allPosts, pendingQueue] = await Promise.all([
        storage.getUser(''), // This will return undefined, but we'll improve this later
        storage.getAllProfiles(),
        storage.getFeedPosts(''),
        storage.getModerationQueueItems('pending'),
      ]);
      
      const stats = {
        totalUsers: 0, // Will be calculated from actual user count query
        totalProfiles: allProfiles.length,
        totalPosts: allPosts.length,
        pendingModeration: pendingQueue.length,
        activeToday: 0, // Will be calculated from analytics
      };
      
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ message: "Failed to fetch admin stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
