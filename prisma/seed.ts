import "dotenv/config";
import { PrismaClient } from "../lib/generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌿 Seeding HaldiBliss database...");

  // Clean existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Seed products (prices in paise — multiply ₹ by 100)
  const products = await prisma.product.createMany({
    data: [
      {
        name: "Turmeric Latte Mix",
        slug: "turmeric-latte-mix",
        description: "Our signature golden milk blend — pure turmeric, ashwagandha & warming spices.",
        longDescription: "Begin your mornings with liquid gold. Our Turmeric Latte Mix combines 100% organic turmeric with black pepper, ashwagandha, cinnamon, and ginger.",
        price: 48000,
        originalPrice: 56000,
        category: "Drinks",
        tags: ["bestseller", "immunity", "anti-inflammatory", "sleep"],
        stock: 150,
        unit: "200g",
        featured: true,
        gradient: "from-haldi-200 to-haldi-500",
        benefits: ["Boosts immunity", "Reduces inflammation", "Better sleep", "Anti-oxidant rich"],
        ingredients: "Organic Turmeric, Black Pepper, Ashwagandha, Cinnamon, Ginger, Cardamom",
      },
      {
        name: "Haldi Doodh Premix",
        slug: "haldi-doodh-premix",
        description: "Traditional golden milk premix with saffron & jaggery. Just add milk.",
        longDescription: "The classic Indian bedtime ritual, elevated. Stone-ground turmeric, pure saffron strands, and unrefined jaggery.",
        price: 39000,
        originalPrice: 45000,
        category: "Drinks",
        tags: ["traditional", "sleep", "immunity"],
        stock: 200,
        unit: "150g",
        featured: true,
        gradient: "from-amber-200 to-amber-400",
        benefits: ["Promotes deep sleep", "Strengthens bones", "Skin glow", "Digestive health"],
        ingredients: "Organic Turmeric, Saffron, Jaggery, Cardamom, Nutmeg",
      },
      {
        name: "Pure Himalayan Shilajit",
        slug: "pure-himalayan-shilajit",
        description: "Authentic resin-form Shilajit sourced from Himalayan rocks. 85+ minerals.",
        longDescription: "Harvested at altitudes above 16,000 feet. Rich in fulvic acid and 85+ trace minerals.",
        price: 129900,
        originalPrice: 159900,
        category: "Supplements",
        tags: ["energy", "strength", "men's health", "premium"],
        stock: 80,
        unit: "30g resin",
        featured: true,
        gradient: "from-stone-300 to-stone-600",
        benefits: ["Natural energy booster", "Cognitive function", "Testosterone support", "Anti-aging"],
        ingredients: "Pure Himalayan Shilajit Resin (85+ minerals, Fulvic Acid)",
      },
      {
        name: "Tulsi Haldi Herbal Tea",
        slug: "tulsi-haldi-herbal-tea",
        description: "A calming immunity blend of tulsi, turmeric, ginger & lemongrass.",
        longDescription: "A soothing cup for every season combining tulsi, raw turmeric, and ginger with lemongrass.",
        price: 29900,
        originalPrice: 35000,
        category: "Teas",
        tags: ["immunity", "relaxation", "caffeine-free"],
        stock: 250,
        unit: "100g (40 cups)",
        featured: true,
        gradient: "from-green-100 to-emerald-300",
        benefits: ["Stress relief", "Immunity boost", "Caffeine-free", "Digestive aid"],
        ingredients: "Tulsi, Turmeric, Ginger, Lemongrass, Black Pepper",
      },
      {
        name: "Chyawanprash Gold",
        slug: "chyawanprash-gold",
        description: "Ancient Ayurvedic formulation with 40+ herbs. Enriched with saffron & gold.",
        price: 65000,
        originalPrice: 75000,
        category: "Supplements",
        tags: ["immunity", "traditional", "family", "bestseller"],
        stock: 120,
        unit: "500g",
        featured: false,
        gradient: "from-orange-100 to-orange-400",
        benefits: ["Immunity builder", "Respiratory health", "Energy & stamina", "Anti-aging"],
        ingredients: "Amla, Ashwagandha, Giloy, Shatavari, Saffron, 40+ Ayurvedic herbs",
      },
      {
        name: "Haldi Achar",
        slug: "haldi-achar",
        description: "Sun-dried raw turmeric pickle in mustard oil. No preservatives.",
        price: 22000,
        category: "Foods",
        tags: ["probiotic", "traditional", "gut-health"],
        stock: 180,
        unit: "250g",
        featured: true,
        gradient: "from-yellow-100 to-haldi-400",
        benefits: ["Gut health", "Natural probiotic", "Anti-inflammatory", "Rich in curcumin"],
        ingredients: "Raw Turmeric, Cold-pressed Mustard Oil, Mustard Seeds, Fenugreek, Salt, Spices",
      },
      {
        name: "Ashwagandha Latte Mix",
        slug: "ashwagandha-latte-mix",
        description: "Stress-relieving adaptogen blend with ashwagandha, cacao & haldi.",
        price: 52000,
        originalPrice: 60000,
        category: "Drinks",
        tags: ["stress-relief", "energy", "adaptogen", "sleep"],
        stock: 100,
        unit: "200g",
        featured: false,
        gradient: "from-amber-100 to-amber-300",
        benefits: ["Reduces cortisol", "Better sleep quality", "Muscle recovery", "Focus & calm"],
        ingredients: "KSM-66 Ashwagandha, Organic Cacao, Turmeric, Dates, Cinnamon, Black Pepper",
      },
      {
        name: "Raw Haldi Honey",
        slug: "raw-haldi-honey",
        description: "Wild forest honey infused with raw turmeric. Unheated & unfiltered.",
        price: 38000,
        originalPrice: 42000,
        category: "Foods",
        tags: ["immunity", "antioxidant", "skin-glow"],
        stock: 90,
        unit: "250g",
        featured: false,
        gradient: "from-yellow-200 to-haldi-500",
        benefits: ["Natural antibacterial", "Skin brightening", "Immunity boost", "Energy"],
        ingredients: "Raw Forest Honey, Organic Raw Turmeric",
      },
    ],
  });

  // Seed admin user
  await prisma.user.create({
    data: {
      phone: "9999999999",
      name: "Admin",
      role: "ADMIN",
    },
  });

  console.log(`✅ Seeded ${products.count} products`);
  console.log("✅ Seeded admin user (phone: 9999999999)");
  console.log("🌟 Database ready!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
