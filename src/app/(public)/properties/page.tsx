import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import PropertyGrid from "@/components/property/PropertyGrid";

export const metadata: Metadata = {
  title: "Properties for Sale",
  description:
    "Browse our selection of Arizona mountain homes, cabins, and land for sale. Find your perfect property in Payson, Show Low, Pinetop, and more.",
};

async function getProperties() {
  return prisma.property.findMany({
    where: {
      status: {
        in: ["ACTIVE", "SOLD"],
      },
    },
    include: {
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
    },
    orderBy: [
      { status: "asc" }, // ACTIVE before SOLD
      { sortOrder: "asc" },
      { createdAt: "desc" },
    ],
  });
}

export const revalidate = 300; // Revalidate every 5 minutes

export default async function PropertiesPage() {
  const properties = await getProperties();

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            Properties for Sale
          </h1>
          <p className="text-gray-600 max-w-3xl text-sm sm:text-base">
            Explore our current selection of Arizona mountain properties.
            Whether you&apos;re looking for a cozy cabin, a family home, or
            vacant land, we have options for every buyer.
          </p>
        </div>

        {/* Property Grid */}
        <PropertyGrid properties={properties} showSoldSection={true} />
      </div>
    </div>
  );
}
