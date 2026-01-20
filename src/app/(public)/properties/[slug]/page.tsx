import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Bed,
  Bath,
  Square,
  MapPin,
  Calendar,
  Home,
  Phone,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import PropertyGallery from "@/components/property/PropertyGallery";
import PropertyInquiryButton from "./PropertyInquiryButton";

interface Props {
  params: { slug: string };
}

async function getProperty(slug: string) {
  return prisma.property.findUnique({
    where: { slug },
    include: {
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
    },
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const property = await getProperty(params.slug);

  if (!property) {
    return { title: "Property Not Found" };
  }

  return {
    title: property.title,
    description: property.description.substring(0, 160),
    openGraph: {
      title: property.title,
      description: property.description.substring(0, 160),
      images: property.images[0]?.url
        ? [{ url: property.images[0].url }]
        : undefined,
    },
  };
}

export const revalidate = 300;

export default async function PropertyDetailPage({ params }: Props) {
  const property = await getProperty(params.slug);

  if (!property) {
    notFound();
  }

  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || "(555) 123-4567";
  const phoneNumberRaw = phoneNumber.replace(/\D/g, "");
  const isSold = property.status === "SOLD";

  const propertyTypeLabels: Record<string, string> = {
    SINGLE_FAMILY: "Single Family Home",
    CONDO: "Condo",
    TOWNHOUSE: "Townhouse",
    MULTI_FAMILY: "Multi-Family",
    LAND: "Land",
    COMMERCIAL: "Commercial",
    OTHER: "Other",
  };

  return (
    <div className="py-6 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-6 text-sm sm:text-base"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Properties
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gallery */}
            <div className="group">
              <PropertyGallery images={property.images} title={property.title} />
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
                About This Property
              </h2>
              <div className="prose prose-gray max-w-none text-sm sm:text-base">
                <p className="whitespace-pre-line text-gray-600 leading-relaxed">
                  {property.description}
                </p>
              </div>
            </div>

            {/* Property Details Grid */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
                Property Details
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                {property.bedrooms && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-50 rounded-lg">
                      <Bed className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Bedrooms</p>
                      <p className="font-semibold">{property.bedrooms}</p>
                    </div>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-50 rounded-lg">
                      <Bath className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Bathrooms</p>
                      <p className="font-semibold">
                        {property.bathrooms.toString()}
                      </p>
                    </div>
                  </div>
                )}
                {property.squareFeet && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-50 rounded-lg">
                      <Square className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Square Feet</p>
                      <p className="font-semibold">
                        {property.squareFeet.toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}
                {property.lotSize && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-50 rounded-lg">
                      <MapPin className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Lot Size</p>
                      <p className="font-semibold">{property.lotSize}</p>
                    </div>
                  </div>
                )}
                {property.yearBuilt && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-50 rounded-lg">
                      <Calendar className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Year Built</p>
                      <p className="font-semibold">{property.yearBuilt}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary-50 rounded-lg">
                    <Home className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Property Type</p>
                    <p className="font-semibold">
                      {propertyTypeLabels[property.propertyType] ||
                        property.propertyType}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Price Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
                {isSold && (
                  <div className="inline-block bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-semibold mb-3">
                    SOLD
                  </div>
                )}
                <p
                  className={`text-2xl sm:text-3xl font-bold ${isSold ? "text-gray-400 line-through" : "text-primary-600"} mb-2`}
                >
                  {formatPrice(property.price.toString())}
                </p>
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  {property.title}
                </h1>
                <p className="text-gray-600 flex items-center gap-1 text-sm sm:text-base">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  {property.address}, {property.city}, {property.state}{" "}
                  {property.zipCode}
                </p>
              </div>

              {/* CTA Card */}
              {!isSold && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">
                    Interested in this property?
                  </h3>
                  <div className="space-y-3">
                    <PropertyInquiryButton property={property} />
                    <a
                      href={`tel:${phoneNumberRaw}`}
                      className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 px-4 rounded-lg font-medium transition-colors"
                    >
                      <Phone className="h-5 w-5" />
                      Call {phoneNumber}
                    </a>
                  </div>
                </div>
              )}

              {/* Contact Info */}
              <div className="bg-primary-50 rounded-xl p-5 sm:p-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Bear Brothers Holdings LLC
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Your trusted partner in Arizona mountain real estate.
                </p>
                <a
                  href={`tel:${phoneNumberRaw}`}
                  className="text-primary-600 font-semibold hover:text-primary-700 flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  {phoneNumber}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
