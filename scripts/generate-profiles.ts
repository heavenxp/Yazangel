// Helper to generate comprehensive profile data
export const locations = {
  "United States": {
    "New York": ["New York City"],
    "California": ["Los Angeles", "San Francisco"],
    "Florida": ["Miami"],
    "Nevada": ["Las Vegas"],
    "Illinois": ["Chicago"],
    "Texas": ["Houston", "Dallas"],
    "Georgia": ["Atlanta"],
    "District of Columbia": ["Washington DC"]
  },
  "Canada": {
    "Ontario": ["Toronto", "Ottawa"],
    "British Columbia": ["Vancouver"],
    "Quebec": ["Montreal"],
    "Alberta": ["Calgary"]
  },
  "United Kingdom": {
    "England": ["London", "Manchester", "Birmingham", "Liverpool", "Leeds"],
    "Scotland": ["Glasgow"]
  },
  "Germany": {
    "Berlin": ["Berlin"],
    "Bavaria": ["Munich"],
    "Hesse": ["Frankfurt"],
    "Hamburg": ["Hamburg"],
    "North Rhine-Westphalia": ["Cologne", "Düsseldorf"]
  },
  "France": {
    "Île-de-France": ["Paris"],
    "Auvergne-Rhône-Alpes": ["Lyon"],
    "Provence-Alpes-Côte d'Azur": ["Marseille", "Nice"],
    "Occitanie": ["Toulouse"],
    "Nouvelle-Aquitaine": ["Bordeaux"]
  },
  "Netherlands": {
    "North Holland": ["Amsterdam"],
    "South Holland": ["Rotterdam", "The Hague"],
    "Utrecht": ["Utrecht"],
    "North Brabant": ["Eindhoven"]
  },
  "Spain": {
    "Catalonia": ["Barcelona"],
    "Madrid": ["Madrid"],
    "Valencia": ["Valencia"],
    "Andalusia": ["Seville", "Malaga"],
    "Balearic Islands": ["Ibiza"]
  },
  "Italy": {
    "Lazio": ["Rome"],
    "Lombardy": ["Milan"],
    "Tuscany": ["Florence"],
    "Campania": ["Naples"],
    "Veneto": ["Venice"],
    "Piedmont": ["Turin"]
  },
  "Switzerland": {
    "Zurich": ["Zurich"],
    "Geneva": ["Geneva"],
    "Basel-Stadt": ["Basel"],
    "Vaud": ["Lausanne"],
    "Bern": ["Bern"]
  },
  "Austria": {
    "Vienna": ["Vienna"],
    "Salzburg": ["Salzburg"],
    "Styria": ["Graz"],
    "Upper Austria": ["Linz"],
    "Tyrol": ["Innsbruck"]
  },
  "Czech Republic": {
    "Prague": ["Prague"],
    "South Moravian": ["Brno"],
    "Moravian-Silesian": ["Ostrava"]
  },
  "Poland": {
    "Masovian": ["Warsaw"],
    "Lesser Poland": ["Krakow"],
    "Pomeranian": ["Gdansk"],
    "Lower Silesian": ["Wroclaw"]
  },
  "Hungary": {
    "Budapest": ["Budapest"],
    "Hajdú-Bihar": ["Debrecen"],
    "Csongrád": ["Szeged"]
  },
  "Ukraine": {
    "Kyiv": ["Kyiv"],
    "Lviv": ["Lviv"],
    "Odessa": ["Odessa"],
    "Kharkiv": ["Kharkiv"]
  },
  "Romania": {
    "Bucharest": ["Bucharest"],
    "Cluj": ["Cluj-Napoca"],
    "Brașov": ["Brasov"],
    "Timiș": ["Timisoara"]
  },
  "Australia": {
    "New South Wales": ["Sydney"],
    "Victoria": ["Melbourne"],
    "Queensland": ["Brisbane", "Gold Coast"],
    "Western Australia": ["Perth"],
    "South Australia": ["Adelaide"]
  },
  "New Zealand": {
    "Auckland": ["Auckland"],
    "Wellington": ["Wellington"],
    "Canterbury": ["Christchurch"],
    "Otago": ["Queenstown"]
  },
  "United Arab Emirates": {
    "Dubai": ["Dubai"],
    "Abu Dhabi": ["Abu Dhabi"],
    "Sharjah": ["Sharjah"]
  },
  "Qatar": {
    "Doha": ["Doha"]
  },
  "Bahrain": {
    "Capital": ["Manama"]
  },
  "Japan": {
    "Tokyo": ["Tokyo", "Yokohama"],
    "Osaka": ["Osaka"],
    "Kyoto": ["Kyoto"],
    "Aichi": ["Nagoya"],
    "Fukuoka": ["Fukuoka"]
  },
  "South Korea": {
    "Seoul": ["Seoul"],
    "Busan": ["Busan"],
    "Incheon": ["Incheon"],
    "Daegu": ["Daegu"]
  },
  "Singapore": {
    "Singapore": ["Singapore"]
  },
  "Thailand": {
    "Bangkok": ["Bangkok"],
    "Phuket": ["Phuket"],
    "Chonburi": ["Pattaya"],
    "Chiang Mai": ["Chiang Mai"]
  },
  "Hong Kong": {
    "Hong Kong": ["Hong Kong"]
  },
  "Brazil": {
    "São Paulo": ["São Paulo"],
    "Rio de Janeiro": ["Rio de Janeiro"],
    "Federal District": ["Brasília"],
    "Santa Catarina": ["Florianópolis"]
  },
  "Mexico": {
    "Mexico City": ["Mexico City"],
    "Quintana Roo": ["Cancún", "Tulum"],
    "Jalisco": ["Guadalajara"],
    "Nuevo León": ["Monterrey"]
  },
  "Colombia": {
    "Bogotá": ["Bogotá"],
    "Antioquia": ["Medellín"],
    "Bolívar": ["Cartagena"],
    "Valle del Cauca": ["Cali"]
  },
  "Argentina": {
    "Buenos Aires": ["Buenos Aires"],
    "Córdoba": ["Córdoba"],
    "Santa Fe": ["Rosario"],
    "Mendoza": ["Mendoza"]
  },
  "Dominican Republic": {
    "Santo Domingo": ["Santo Domingo"],
    "La Altagracia": ["Punta Cana"],
    "Santiago": ["Santiago de los Caballeros"]
  },
  "South Africa": {
    "Western Cape": ["Cape Town"],
    "Gauteng": ["Johannesburg", "Pretoria"],
    "KwaZulu-Natal": ["Durban"]
  },
  "Morocco": {
    "Marrakesh-Safi": ["Marrakech"],
    "Casablanca-Settat": ["Casablanca"],
    "Tanger-Tetouan-Al Hoceima": ["Tangier"],
    "Rabat-Salé-Kénitra": ["Rabat"]
  }
};

const firstNames = [
  "Sofia", "Isabella", "Emma", "Olivia", "Ava", "Charlotte", "Amelia", "Mia",
  "Harper", "Evelyn", "Abigail", "Emily", "Elizabeth", "Mila", "Ella", "Avery",
  "Scarlett", "Grace", "Chloe", "Victoria", "Riley", "Aria", "Lily", "Aubrey",
  "Zoey", "Penelope", "Lillian", "Addison", "Layla", "Natalie", "Camila", "Hannah",
  "Brooklyn", "Zoe", "Nora", "Leah", "Savannah", "Audrey", "Claire", "Eleanor",
  "Skylar", "Ellie", "Samantha", "Stella", "Paisley", "Violet", "Mila", "Allison",
  "Alexa", "Anna", "Hazel", "Aaliyah", "Ariana", "Lucy", "Caroline", "Sarah",
  "Genesis", "Kennedy", "Sadie", "Gabriella", "Madelyn", "Adeline", "Maya", "Autumn",
  "Aurora", "Piper", "Hailey", "Eliana", "Gianna", "Willow", "Luna", "Bella",
  "Naomi", "Elena", "Eva", "Ivy", "Emilia", "Nova", "Delilah", "Jade", "Melody",
  "Athena", "Ruby", "Lydia", "Alexandra", "Valentina", "Isla", "Kinsley", "Quinn",
  "Jasmine", "Sophie", "Josephine", "Madeline", "Alice", "Jessica", "Morgan", "Paige",
  "Natalia", "Serenity", "Reagan", "Eloise", "Cora", "Arya", "Leilani", "Juliana",
  "Khloe", "Vivian", "Kaylee", "Isabelle", "Adalynn", "Mackenzie", "Peyton", "Brielle",
  "Eva", "Arabella", "Eliza", "Eden", "Anastasia", "Ryleigh", "Emery", "Millie",
  "Iris", "Cecilia", "Lyla", "Adalyn", "Kylie", "Finn", "Rose", "Dakota"
];

const bodyTypes = ["Slim", "Athletic", "Petite", "Average", "Curvy"];
const ethnicities = ["Caucasian", "Asian", "Hispanic", "African American", "Mixed", "Middle Eastern", "Latina"];
const hairColors = ["Blonde", "Brunette", "Brown", "Black", "Red"];
const eyeColors = ["Blue", "Brown", "Green", "Hazel", "Gray"];
const piercings = ["None", "Ears", "Multiple", "Ears, Nose"];
const tattoos = ["None", "Small", "Yes"];
const smokesOptions = ["No", "Yes", "Occasionally"];
const drinksOptions = ["No", "Yes", "Socially", "Occasionally"];
const educationLevels = ["High School", "Some College", "Bachelor's Degree", "Master's Degree", "MBA", "PhD"];
const tags = [
  ["GFE", "Travel"],
  ["PSE", "VIP"],
  ["SB", "GFE"],
  ["APR", "VIP"],
  ["GFE", "PSE", "APR"],
  ["Travel", "GFE"],
  ["VIP", "PSE"],
  ["SB", "APR"],
  ["GFE"],
  ["Travel", "VIP"]
];

const taglines = [
  "Luxury companion for elite gentlemen",
  "Elite travel companion",
  "Sweet and sophisticated",
  "Your perfect date",
  "Model & influencer",
  "Intelligent and elegant",
  "Adventure seeker",
  "Sophisticated beauty",
  "Fun and vibrant",
  "Classy and charming"
];

const imageUrls = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&h=800&fit=crop"
];

function random<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomAge() {
  return Math.floor(Math.random() * 12) + 21; // 21-32
}

function randomRating(isExclusive: boolean) {
  return isExclusive ? 9.9 : parseFloat((Math.random() * 0.5 + 4.5).toFixed(1));
}

export function generateProfiles() {
  const profiles = [];
  let nameIndex = 0;

  for (const [country, regions] of Object.entries(locations)) {
    for (const [state, cities] of Object.entries(regions)) {
      for (const city of cities) {
        const name = firstNames[nameIndex % firstNames.length];
        nameIndex++;
        
        const isExclusive = Math.random() > 0.7;
        const isFeatured = Math.random() > 0.6;
        const isOnline = Math.random() > 0.5;

        profiles.push({
          name,
          age: randomAge(),
          height: `5'${Math.floor(Math.random() * 6) + 4}"`,
          bodyType: random(bodyTypes),
          ethnicity: random(ethnicities),
          hairColor: random(hairColors),
          eyeColor: random(eyeColors),
          piercings: random(piercings),
          tattoos: random(tattoos),
          smokes: random(smokesOptions),
          drinks: random(drinksOptions),
          education: random(educationLevels),
          tagline: random(taglines),
          description: `Professional companion in ${city}. Available for upscale events, dinner dates, and exclusive experiences.`,
          location: `${city}, ${country}`,
          country,
          state,
          city,
          imageUrl: random(imageUrls),
          galleryImages: [random(imageUrls), random(imageUrls)],
          availability: random(["available_now", "available_tonight", "unavailable"]),
          availabilitySchedule: "Available by appointment\nAdvance booking preferred",
          policy: "Upscale gentlemen only. Respectful communication required.",
          isOnline,
          isExclusive,
          isFeatured,
          tags: random(tags),
          services: [
            { name: "Dinner Date", hourlyRate: Math.floor(Math.random() * 300) + 400 },
            { name: "Event Companion", hourlyRate: Math.floor(Math.random() * 400) + 500 }
          ],
          category: isExclusive ? "exclusive" : random(["premium", "standard", "vip"]),
          contactInfo: "Available via platform",
          phoneNumber: `+1 (${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
          socialMedia: {
            instagram: `https://instagram.com/${name.toLowerCase()}.${city.toLowerCase().replace(/\s/g, '')}`
          },
          rating: randomRating(isExclusive),
          reviewCount: Math.floor(Math.random() * 30) + 5,
          viewCount: Math.floor(Math.random() * 9000) + 1000
        });
      }
    }
  }

  return profiles;
}
