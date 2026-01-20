"use client";

import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Property, PropertyImage } from "@prisma/client";

type PropertyWithImages = Property & {
  images: PropertyImage[];
};

interface PropertyCardProps {
  property: PropertyWithImages;
  onInquire?: () => void;
}

export default function PropertyCard({
  property,
  onInquire,
}: PropertyCardProps) {
  const primaryImage = property.images.find((img) => img.isPrimary) ||
    property.images[0] || {
      url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800",
      altText: property.title,
    };

  const isSold = property.status === "SOLD";

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/properties/${property.slug}`}>
          <Image
            src={primaryImage.url}
            alt={primaryImage.altText || property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>

        {/* SOLD Badge */}
        {isSold && (
          <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm uppercase shadow-lg">
            SOLD
          </div>
        )}

        {/* Price Badge */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
          <span
            className={`text-xl font-bold ${isSold ? "text-gray-500 line-through" : "text-primary-600"}`}
          >
            {formatPrice(property.price.toString())}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <Link href={`/properties/${property.slug}`}>
          <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors mb-2">
            {property.title}
          </h3>
        </Link>

        {/* Location */}
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="truncate">
            {property.city}, {property.state} {property.zipCode}
          </span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 text-gray-600 text-sm mb-4">
          {property.bedrooms && (
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.bedrooms} bed</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.bathrooms.toString()} bath</span>
            </div>
          )}
          {property.squareFeet && (
            <div className="flex items-center gap-1">
              <Square className="h-4 w-4" />
              <span>{property.squareFeet.toLocaleString()} sqft</span>
            </div>
          )}
        </div>

        {/* CTA Button */}
        {!isSold && onInquire && (
          <button
            onClick={onInquire}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
          >
            Interested? Let&apos;s Talk!
          </button>
        )}

        {isSold && (
          <div className="w-full bg-gray-200 text-gray-500 py-3 px-4 rounded-lg font-medium text-center">
            Property Sold
          </div>
        )}
      </div>
    </div>
  );
}
