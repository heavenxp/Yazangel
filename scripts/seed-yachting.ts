// Seed script for Yachting database with comprehensive international coverage
import { db } from "../server/db";
import { profiles, reviews, users } from "@shared/schema";
import { generateProfiles } from "./generate-profiles";

async function seed() {
  console.log("🌱 Seeding Yachting database with comprehensive international coverage...");

  // Generate all profiles
  const sampleProfiles = generateProfiles();

  console.log(`\n📊 Generated ${sampleProfiles.length} profiles across 33 countries`);

  // Insert profiles
  console.log("\n📸 Creating profiles...");
  const createdProfiles = [];
  let count = 0;
  
  for (const profile of sampleProfiles) {
    const [created] = await db.insert(profiles).values(profile).returning();
    createdProfiles.push(created);
    count++;
    
    // Log progress every 10 profiles
    if (count % 10 === 0) {
      console.log(`  ✓ ${count}/${sampleProfiles.length} profiles created...`);
    }
  }
  console.log(`  ✅ All ${createdProfiles.length} profiles created successfully!`);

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
  console.log("\n⭐ Creating sample reviews...");
  const reviewProfiles = createdProfiles.slice(0, 10); // First 10 profiles get reviews
  let reviewCount = 0;
  
  for (const profile of reviewProfiles) {
    await db.insert(reviews).values({
      profileId: profile.id,
      userId: reviewer.id,
      rating: 5,
      comment: `Excellent experience with ${profile.name}. Professional, charming, and great company.`,
    });
    reviewCount++;
  }
  console.log(`  ✓ ${reviewCount} reviews created`);

  // Count profiles by country
  const countryCounts = sampleProfiles.reduce((acc, p) => {
    acc[p.country] = (acc[p.country] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  console.log("\n✅ Seeding complete!");
  console.log(`\n🌍 Geographic Coverage:`);
  
  const sortedCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]);
  for (const [country, count] of sortedCountries) {
    console.log(`  • ${country}: ${count} profiles`);
  }
  
  console.log(`\n📈 Total: ${createdProfiles.length} profiles across ${Object.keys(countryCounts).length} countries`);
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});
