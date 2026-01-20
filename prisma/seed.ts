import { PrismaClient, PropertyType, PropertyStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@bearbrothers.com" },
    update: {},
    create: {
      email: "admin@bearbrothers.com",
      passwordHash: hashedPassword,
      name: "Admin User",
      role: "SUPER_ADMIN",
    },
  });

  console.log("Created admin user:", admin.email);

  // Create site settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      companyName: "Bear Brothers Holdings LLC",
      phoneNumber: "(555) 123-4567",
      email: "info@bearbrothersholdings.com",
      ctaText: "Interested? Let's Talk!",
      aboutText:
        "Bear Brothers Holdings LLC is a family-owned real estate company dedicated to helping families find their perfect home. With years of experience in the Arizona market, we specialize in mountain properties and family homes.",
      facebookUrl:
        "https://www.facebook.com/people/Bear-Brothers-Holdings-LLC/61586156451845/",
    },
  });

  console.log("Created site settings");

  // Create sample properties
  const properties = [
    {
      slug: "mountain-view-retreat",
      title: "Mountain View Retreat",
      description:
        "Stunning mountain retreat with panoramic views. This beautifully updated home features an open floor plan, modern kitchen with granite countertops, and a spacious deck perfect for enjoying Arizona sunsets. The property includes a two-car garage and is situated on a quiet cul-de-sac.",
      price: 425000,
      address: "123 Pine Ridge Road",
      city: "Payson",
      state: "AZ",
      zipCode: "85541",
      bedrooms: 3,
      bathrooms: 2,
      squareFeet: 1850,
      lotSize: "0.5 acres",
      yearBuilt: 2005,
      propertyType: PropertyType.SINGLE_FAMILY,
      status: PropertyStatus.ACTIVE,
      featured: true,
      sortOrder: 1,
    },
    {
      slug: "forest-cabin-escape",
      title: "Forest Cabin Escape",
      description:
        "Cozy cabin nestled among the pines. This charming property offers the perfect getaway with its rustic wood interior, stone fireplace, and wraparound porch. Recently updated with new roof and HVAC system.",
      price: 285000,
      address: "456 Timber Lane",
      city: "Show Low",
      state: "AZ",
      zipCode: "85901",
      bedrooms: 2,
      bathrooms: 1,
      squareFeet: 1200,
      lotSize: "0.75 acres",
      yearBuilt: 1998,
      propertyType: PropertyType.SINGLE_FAMILY,
      status: PropertyStatus.ACTIVE,
      featured: true,
      sortOrder: 2,
    },
    {
      slug: "lakefront-luxury",
      title: "Lakefront Luxury Home",
      description:
        "Exceptional lakefront property with private dock access. This executive home features 4 bedrooms, gourmet kitchen, home theater, and floor-to-ceiling windows showcasing breathtaking lake views.",
      price: 875000,
      address: "789 Lakeshore Drive",
      city: "Pinetop-Lakeside",
      state: "AZ",
      zipCode: "85935",
      bedrooms: 4,
      bathrooms: 3.5,
      squareFeet: 3200,
      lotSize: "1.2 acres",
      yearBuilt: 2018,
      propertyType: PropertyType.SINGLE_FAMILY,
      status: PropertyStatus.ACTIVE,
      featured: true,
      sortOrder: 3,
    },
    {
      slug: "sold-ranch-property",
      title: "Peaceful Ranch Property",
      description:
        "Beautiful ranch-style home on expansive lot. Perfect for horses or hobby farming. Includes barn, workshop, and fenced pastures.",
      price: 550000,
      address: "321 Ranch Road",
      city: "Heber",
      state: "AZ",
      zipCode: "85928",
      bedrooms: 4,
      bathrooms: 2.5,
      squareFeet: 2400,
      lotSize: "5 acres",
      yearBuilt: 2001,
      propertyType: PropertyType.SINGLE_FAMILY,
      status: PropertyStatus.SOLD,
      featured: false,
      sortOrder: 100,
    },
  ];

  for (const property of properties) {
    const created = await prisma.property.upsert({
      where: { slug: property.slug },
      update: {},
      create: property,
    });

    // Add sample images
    await prisma.propertyImage.createMany({
      data: [
        {
          propertyId: created.id,
          url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800",
          altText: `${created.title} - Exterior`,
          isPrimary: true,
          sortOrder: 0,
        },
        {
          propertyId: created.id,
          url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
          altText: `${created.title} - Living Room`,
          isPrimary: false,
          sortOrder: 1,
        },
        {
          propertyId: created.id,
          url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800",
          altText: `${created.title} - Kitchen`,
          isPrimary: false,
          sortOrder: 2,
        },
      ],
      skipDuplicates: true,
    });

    console.log("Created property:", created.title);
  }

  // Create sample leads
  const leads = [
    {
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "(555) 234-5678",
      message:
        "I'm very interested in scheduling a viewing of this property. Is it available this weekend?",
      isContacted: true,
      notes: "Called back, scheduled viewing for Saturday",
    },
    {
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "(555) 345-6789",
      message:
        "We're looking to relocate to the area. Can you tell me more about the neighborhood?",
      isContacted: false,
    },
    {
      name: "Mike Williams",
      email: "mikew@email.com",
      phone: "(555) 456-7890",
      message: "What are the HOA fees for this property?",
      isContacted: true,
      notes: "Responded via email with HOA details",
    },
  ];

  // Get the first property for leads
  const firstProperty = await prisma.property.findFirst({
    where: { status: "ACTIVE" },
  });

  for (const lead of leads) {
    await prisma.lead.create({
      data: {
        ...lead,
        propertyId: firstProperty?.id,
        source: "website",
      },
    });
    console.log("Created lead:", lead.name);
  }

  console.log("\nSeed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
