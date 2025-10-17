import { db } from "./db";
import { profiles } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Sample profiles
  const sampleProfiles = [
    {
      name: "Sophia Rose",
      tagline: "Elegant companion with a warm personality",
      description: "Professional, discreet, and engaging. I provide premium companionship services with the utmost professionalism. Available for dinner dates, events, and private encounters.",
      location: "Manhattan, NY",
      city: "New York",
      state: "NY",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop"
      ],
      availability: "available_now",
      isExclusive: false,
      category: "Elite Companion",
    },
    {
      name: "Isabella Chen",
      tagline: "Sophisticated and charming",
      description: "I'm an educated, well-traveled companion who enjoys fine dining, cultural events, and meaningful conversations. Let me make your evening unforgettable.",
      location: "Beverly Hills, CA",
      city: "Los Angeles",
      state: "CA",
      imageUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=600&fit=crop"
      ],
      availability: "available_tonight",
      isExclusive: true,
      category: "VIP Experience",
    },
    {
      name: "Maya Thompson",
      tagline: "Your perfect date night companion",
      description: "Fun, outgoing, and always up for an adventure. Whether it's a quiet dinner or a night on the town, I'll ensure you have an amazing time.",
      location: "Chicago, IL",
      city: "Chicago",
      state: "IL",
      imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop"
      ],
      availability: "available_now",
      isExclusive: false,
      category: "Elite Companion",
    },
    {
      name: "Victoria Laurent",
      tagline: "Luxury companionship redefined",
      description: "Experience the ultimate in refined elegance. I cater exclusively to discerning gentlemen who appreciate the finer things in life.",
      location: "South Beach, FL",
      city: "Miami",
      state: "FL",
      imageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=600&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=600&fit=crop"
      ],
      availability: "available_tonight",
      isExclusive: true,
      category: "VIP Experience",
    },
    {
      name: "Alexis Morgan",
      tagline: "Adventurous and spontaneous",
      description: "Life is too short to be boring! I bring energy, excitement, and genuine connection to every encounter. Let's create unforgettable memories together.",
      location: "Las Vegas, NV",
      city: "Las Vegas",
      state: "NV",
      imageUrl: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=400&h=600&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop"
      ],
      availability: "available_now",
      isExclusive: false,
      category: "Elite Companion",
    },
    {
      name: "Natalie Winters",
      tagline: "Exclusive luxury companionship",
      description: "Verified elite companion offering the highest level of discretion and sophistication. Available only to verified members.",
      location: "Pacific Heights, CA",
      city: "San Francisco",
      state: "CA",
      imageUrl: "https://images.unsplash.com/photo-1479936343636-73cdc5aae0c3?w=400&h=600&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=400&h=600&fit=crop"
      ],
      availability: "unavailable",
      isExclusive: true,
      category: "VIP Experience",
    },
    {
      name: "Emma Sinclair",
      tagline: "Grace, beauty, and intelligence",
      description: "Oxford-educated companion with a passion for art, literature, and stimulating conversation. Perfect for social events and private engagements.",
      location: "Back Bay, MA",
      city: "Boston",
      state: "MA",
      imageUrl: "https://images.unsplash.com/photo-1502378735452-bc7d86632805?w=400&h=600&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop"
      ],
      availability: "available_tonight",
      isExclusive: false,
      category: "Elite Companion",
    },
    {
      name: "Scarlett Davis",
      tagline: "Your premier exclusive experience",
      description: "Top-rated exclusive companion with hundreds of five-star reviews. Verified elite status. Available only to verified members seeking the absolute best.",
      location: "Capitol Hill, WA",
      city: "Seattle",
      state: "WA",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1464863979621-258859e62245?w=400&h=600&fit=crop"
      ],
      availability: "available_now",
      isExclusive: true,
      category: "VIP Experience",
      rating: 4.9,
      reviewCount: 47,
    },
  ];

  try {
    await db.insert(profiles).values(sampleProfiles);
    console.log("✓ Successfully seeded database with sample profiles");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("Seeding complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  });
