// Seed script for Yachting database with Instagram-style sample data
import { db } from "../server/db";
import { profiles, reviews, users } from "@shared/schema";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding Yachting database...");

  // Sample profiles with Instagram-style data
  const sampleProfiles = [
    {
      name: "Sofia",
      age: 24,
      height: "5'7\"",
      bodyType: "Slim",
      ethnicity: "Caucasian",
      hairColor: "Blonde",
      eyeColor: "Blue",
      piercings: "Ears",
      tattoos: "None",
      smokes: "No",
      drinks: "Socially",
      education: "Bachelor's Degree",
      tagline: "Luxury companion for elite gentlemen",
      description: "Sophisticated and elegant companion available for dinner dates, events, and travel. I speak English, French, and Spanish fluently.",
      location: "Miami Beach, FL",
      country: "United States",
      state: "Florida",
      city: "Miami",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=800&fit=crop"
      ],
      availability: "available_now",
      availabilitySchedule: "Monday - Friday: 6pm - 2am\nWeekends: 2pm - 4am\nAdvance booking preferred, same-day available",
      policy: "Upscale gentlemen only. Respectful communication required. Advance deposits for outcalls. No explicit requests. Screening required for new clients.",
      isOnline: true,
      isExclusive: false,
      isFeatured: true,
      tags: ["GFE", "Travel", "APR"],
      services: [
        { name: "GF Experience", hourlyRate: 500 },
        { name: "Dinner Date", hourlyRate: 400 },
        { name: "Travel Companion", hourlyRate: 800 },
        { name: "Overnight", hourlyRate: 2500 },
      ],
      category: "premium",
      contactInfo: "Available via platform messaging",
      phoneNumber: "+1 (305) 111-2233",
      socialMedia: {
        instagram: "https://instagram.com/sofia.miami",
        twitter: "https://twitter.com/sofia_luxury",
        onlyfans: "https://onlyfans.com/sofia_premium"
      },
      rating: 5.0,
      reviewCount: 12,
      viewCount: 2453,
    },
    {
      name: "Isabella",
      age: 26,
      height: "5'9\"",
      bodyType: "Athletic",
      ethnicity: "Hispanic",
      hairColor: "Brown",
      eyeColor: "Brown",
      piercings: "Ears",
      tattoos: "Small",
      smokes: "No",
      drinks: "Yes",
      education: "Master's Degree",
      tagline: "Elite travel companion",
      description: "Professional model and travel companion. Perfect for business events, galas, and international trips.",
      location: "London, UK",
      country: "United Kingdom",
      state: "England",
      city: "London",
      imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=800&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop"
      ],
      availability: "available_tonight",
      availabilitySchedule: "Available daily by appointment\nPrefer 24-48 hour advance notice\nLimited same-day availability\nTravel bookings: 1 week minimum notice",
      policy: "Elite clientele only. Reference verification required. 50% deposit for first-time bookings. Professional conduct expected. Cancellations within 24 hours subject to deposit forfeiture.",
      isOnline: false,
      isExclusive: false,
      isFeatured: true,
      tags: ["PSE", "VIP", "Travel"],
      services: [
        { name: "Event Appearance", hourlyRate: 600 },
        { name: "Travel Companion", hourlyRate: 1000 },
        { name: "Photoshoot", hourlyRate: 700 },
        { name: "Weekend Getaway", hourlyRate: 5000 },
      ],
      category: "vip",
      contactInfo: "Contact through booking",
      phoneNumber: "+1 (555) 123-4567",
      socialMedia: {
        twitter: "https://twitter.com/sophia_vip",
        instagram: "https://instagram.com/sophia.elite",
        onlyfans: "https://onlyfans.com/sophia_exclusive"
      },
      rating: 5.0,
      reviewCount: 18,
      viewCount: 5621,
    },
    {
      name: "Emma",
      age: 22,
      height: "5'5\"",
      bodyType: "Petite",
      ethnicity: "Asian",
      hairColor: "Black",
      eyeColor: "Brown",
      piercings: "Multiple",
      tattoos: "None",
      smokes: "No",
      drinks: "Occasionally",
      education: "Bachelor's Degree",
      tagline: "Sweet and sophisticated",
      description: "College graduate with a passion for art and culture. Great conversation and company for any occasion.",
      location: "Berlin, Germany",
      country: "Germany",
      state: "Berlin",
      city: "Berlin",
      imageUrl: "https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?w=800&h=800&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop"
      ],
      availability: "unavailable",
      availabilitySchedule: "Currently on hiatus\nBooking for next month\nCheck back for updated availability",
      policy: "Respectful communication only. Screening required. References preferred. Safe and clean environment expected. No explicit discussions.",
      isOnline: true,
      isExclusive: false,
      isFeatured: false,
      tags: ["SB", "GFE", "APR"],
      services: [
        { name: "GF Experience", hourlyRate: 350 },
        { name: "Museum Date", hourlyRate: 300 },
        { name: "Sugar Baby", hourlyRate: 2000 },
        { name: "Dinner Date", hourlyRate: 350 },
      ],
      category: "standard",
      contactInfo: "Message for availability",
      phoneNumber: "+1 (555) 234-5678",
      socialMedia: {
        instagram: "https://instagram.com/emma.art",
        twitter: "https://twitter.com/emma_nyc"
      },
      rating: 5.0,
      reviewCount: 8,
      viewCount: 1832,
    },
    {
      name: "Olivia",
      age: 28,
      height: "5'8\"",
      bodyType: "Curvy",
      ethnicity: "African American",
      hairColor: "Black",
      eyeColor: "Brown",
      piercings: "Ears",
      tattoos: "None",
      smokes: "No",
      drinks: "Yes",
      education: "Master's Degree",
      tagline: "Exclusive VIP experience",
      description: "Elite companion for discerning gentlemen. Available only to verified members. Expertise in business events and luxury travel.",
      location: "Dubai, UAE",
      country: "United Arab Emirates",
      state: "Dubai",
      city: "Dubai",
      imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=800&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&h=800&fit=crop"
      ],
      availability: "available_tonight",
      availabilitySchedule: "Verified members: Available daily\nEvening appointments preferred: 7pm - 1am\nWeekend daytime: By special arrangement\nInternational travel: 2 weeks notice",
      policy: "VERIFIED MEMBERS ONLY. Full screening mandatory. Professional references required. Deposits non-refundable. Upscale venues only. Discretion paramount.",
      isOnline: true,
      isExclusive: true,
      isFeatured: false,
      tags: ["VIP", "PSE", "APR"],
      services: [
        { name: "VIP Event", hourlyRate: 1200 },
        { name: "Business Dinner", hourlyRate: 800 },
        { name: "Travel Companion", hourlyRate: 1500 },
        { name: "Weekend Experience", hourlyRate: 8000 },
      ],
      category: "exclusive",
      contactInfo: "Verified members only",
      phoneNumber: "+1 (555) 345-6789",
      socialMedia: {
        instagram: "https://instagram.com/olivia.vip",
        twitter: "https://twitter.com/olivia_exclusive",
        onlyfans: "https://onlyfans.com/olivia_elite"
      },
      rating: 9.9,
      reviewCount: 24,
      viewCount: 8942,
    },
    {
      name: "Mia",
      age: 25,
      height: "5'6\"",
      bodyType: "Average",
      ethnicity: "Caucasian",
      hairColor: "Red",
      eyeColor: "Green",
      piercings: "Ears",
      tattoos: "Yes",
      smokes: "No",
      drinks: "Socially",
      education: "Some College",
      tagline: "Your perfect date",
      description: "Fun, energetic, and always dressed to impress. Love dining at fine restaurants and exploring the city nightlife.",
      location: "Sydney, Australia",
      country: "Australia",
      state: "New South Wales",
      city: "Sydney",
      imageUrl: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=800&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=800&fit=crop"
      ],
      availability: "available_now",
      availabilitySchedule: "Available 24/7\n\nPrefer 2-hour minimum booking\nOvernight available",
      policy: "• Verification required\n• Upscale locations only\n• Flexible on rates for longer dates\n• Travel companion available\n• References appreciated",
      isOnline: true,
      isExclusive: false,
      isFeatured: false,
      tags: ["GFE", "PSE", "SB"],
      services: [
        { name: "Dinner Date", hourlyRate: 400 },
        { name: "Club Night", hourlyRate: 500 },
        { name: "GF Experience", hourlyRate: 450 },
        { name: "Overnight", hourlyRate: 2200 },
      ],
      category: "premium",
      contactInfo: "Available now",
      phoneNumber: "+1 (305) 456-7890",
      socialMedia: {
        instagram: "https://instagram.com/mia.miami",
        onlyfans: "https://onlyfans.com/mia_fun"
      },
      rating: 5.0,
      reviewCount: 15,
      viewCount: 3201,
    },
    {
      name: "Ava",
      age: 23,
      height: "5'10\"",
      bodyType: "Slim",
      ethnicity: "Mixed",
      hairColor: "Blonde",
      eyeColor: "Blue",
      piercings: "Ears, Nose",
      tattoos: "Small",
      smokes: "No",
      drinks: "Occasionally",
      education: "High School",
      tagline: "Model & influencer",
      description: "Professional model with a vibrant personality. Great for social events, photo shoots, or just a fun evening out.",
      location: "Paris, France",
      country: "France",
      state: "Île-de-France",
      city: "Paris",
      imageUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=800&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop"
      ],
      availability: "unavailable",
      availabilitySchedule: "Currently on break\nBooking for November\nFollow my socials for updates",
      policy: "• Professional photography welcome\n• Event appearances available\n• Travel bookings accepted\n• Advance notice required\n• Portfolio available upon request",
      isOnline: false,
      isExclusive: false,
      isFeatured: false,
      tags: ["APR", "PSE", "VIP"],
      services: [
        { name: "Event Appearance", hourlyRate: 500 },
        { name: "Photoshoot", hourlyRate: 600 },
        { name: "Social Event", hourlyRate: 450 },
        { name: "Dinner Date", hourlyRate: 400 },
      ],
      category: "standard",
      contactInfo: "Book in advance",
      phoneNumber: "+1 (323) 654-9870",
      socialMedia: {
        instagram: "https://instagram.com/ava.model",
        twitter: "https://twitter.com/ava_la"
      },
      rating: 5.0,
      reviewCount: 20,
      viewCount: 4782,
    },
    {
      name: "Charlotte",
      age: 27,
      height: "5'7\"",
      bodyType: "Athletic",
      ethnicity: "Caucasian",
      hairColor: "Brunette",
      eyeColor: "Hazel",
      piercings: "None",
      tattoos: "None",
      smokes: "No",
      drinks: "Yes",
      education: "MBA",
      tagline: "Intelligent and elegant",
      description: "MBA graduate with expertise in business and finance. Perfect companion for business dinners and networking events.",
      location: "Toronto, Canada",
      country: "Canada",
      state: "Ontario",
      city: "Toronto",
      imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop",
      galleryImages: [],
      availability: "available_tonight",
      availabilitySchedule: "Available evenings & weekends\n\nWeekdays: 7pm - 1am\nWeekends: 2pm - 3am",
      policy: "• Must be verified member\n• Shower facilities required\n• 2-hour minimum\n• Outcall preferred\n• Respectful clients only",
      isOnline: false,
      isExclusive: true,
      isFeatured: false,
      tags: ["SB", "GFE", "VIP"],
      services: [
        { name: "Business Dinner", hourlyRate: 700 },
        { name: "Corporate Event", hourlyRate: 900 },
        { name: "Sugar Baby", hourlyRate: 3000 },
        { name: "Weekend Trip", hourlyRate: 6000 },
      ],
      category: "exclusive",
      contactInfo: "Verified only",
      phoneNumber: "+1 (212) 987-6543",
      socialMedia: {
        instagram: "https://instagram.com/charlotte.nyc",
        onlyfans: "https://onlyfans.com/charlotte_vip"
      },
      rating: 9.9,
      reviewCount: 16,
      viewCount: 6210,
    },
    {
      name: "Amelia",
      age: 24,
      height: "5'6\"",
      bodyType: "Curvy",
      ethnicity: "Hispanic",
      hairColor: "Brown",
      eyeColor: "Brown",
      piercings: "Ears",
      tattoos: "Yes",
      smokes: "No",
      drinks: "Socially",
      education: "Bachelor's Degree",
      tagline: "Adventure seeker",
      description: "Love to travel and explore new places. Fluent in multiple languages. Available for weekend getaways and international trips.",
      location: "Tokyo, Japan",
      country: "Japan",
      state: "Tokyo",
      city: "Tokyo",
      imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=800&fit=crop",
      galleryImages: [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop",
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=800&fit=crop"
      ],
      availability: "available_now",
      availabilitySchedule: "Flexible schedule\nWeekend trips preferred\nSame-day bookings welcome\nInternational travel: 1 week notice",
      policy: "• Background check appreciated\n• Travel expenses covered separately\n• Multilingual services available\n• Adventure-friendly\n• References checked",
      isOnline: true,
      isExclusive: false,
      isFeatured: true,
      tags: ["Travel", "GFE", "APR"],
      services: [
        { name: "Travel Companion", hourlyRate: 750 },
        { name: "Weekend Getaway", hourlyRate: 4500 },
        { name: "Dinner Date", hourlyRate: 450 },
        { name: "International Trip", hourlyRate: 1200 },
      ],
      category: "premium",
      contactInfo: "Message me",
      phoneNumber: "+1 (415) 333-7788",
      socialMedia: {
        instagram: "https://instagram.com/amelia.travels",
        twitter: "https://twitter.com/amelia_adventure",
        onlyfans: "https://onlyfans.com/amelia_explorer"
      },
      rating: 5.0,
      reviewCount: 11,
      viewCount: 2891,
    },
  ];

  // Insert profiles
  console.log("📸 Creating profiles...");
  const createdProfiles = [];
  for (const profile of sampleProfiles) {
    const [created] = await db.insert(profiles).values(profile).returning();
    createdProfiles.push(created);
    console.log(`  ✓ ${profile.name} - ${profile.city}`);
  }

  // Create a test verified user for reviews
  console.log("\n👤 Creating sample reviewer...");
  const [reviewer] = await db
    .insert(users)
    .values({
      id: "sample-reviewer-1",
      email: "reviewer@example.com",
      firstName: "John",
      lastName: "Smith",
      isVerified: true,
      isAdmin: false,
    })
    .onConflictDoUpdate({
      target: users.id,
      set: { updatedAt: new Date() },
    })
    .returning();
  console.log(`  ✓ ${reviewer.firstName} ${reviewer.lastName}`);

  // Add sample reviews
  console.log("\n⭐ Creating reviews...");
  const sampleReviews = [
    {
      profileId: createdProfiles[0].id,
      userId: reviewer.id,
      rating: 5,
      comment: "Absolutely wonderful experience! Sofia was professional, charming, and made the evening unforgettable. Highly recommend for business dinners.",
    },
    {
      profileId: createdProfiles[1].id,
      userId: reviewer.id,
      rating: 5,
      comment: "Isabella exceeded all expectations. She was punctual, elegant, and a great conversationalist. Perfect for high-profile events.",
    },
    {
      profileId: createdProfiles[0].id,
      userId: reviewer.id,
      rating: 5,
      comment: "Second time booking Sofia and she never disappoints. Great companion for travel - knows how to enjoy fine dining and culture.",
    },
  ];

  for (const review of sampleReviews) {
    await db.insert(reviews).values(review);
    console.log(`  ✓ Review added for profile ${review.profileId.substring(0, 8)}...`);
  }

  console.log("\n✅ Seeding complete!");
  console.log(`📊 Created ${createdProfiles.length} profiles and ${sampleReviews.length} reviews`);
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});
