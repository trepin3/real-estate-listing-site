"use client";

import { useState } from "react";
import PropertyCard from "./PropertyCard";
import PropertyInquiryModal from "../lead/PropertyInquiryModal";
import type { Property, PropertyImage } from "@prisma/client";

type PropertyWithImages = Property & {
  images: PropertyImage[];
};

interface PropertyGridProps {
  properties: PropertyWithImages[];
  showSoldSection?: boolean;
}

export default function PropertyGrid({
  properties,
  showSoldSection = true,
}: PropertyGridProps) {
  const [selectedProperty, setSelectedProperty] =
    useState<PropertyWithImages | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeProperties = properties.filter((p) => p.status !== "SOLD");
  const soldProperties = properties.filter((p) => p.status === "SOLD");

  const handleInquire = (property: PropertyWithImages) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  return (
    <>
      {/* Active Properties Grid - Mobile-first responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {activeProperties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            onInquire={() => handleInquire(property)}
          />
        ))}
      </div>

      {/* Empty State for Active Properties */}
      {activeProperties.length === 0 && (
        <div className="text-center py-12 sm:py-16 lg:py-20">
          <div className="text-gray-400 mb-4">
            <svg
              className="mx-auto h-12 w-12 sm:h-16 sm:w-16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            No Active Listings
          </h3>
          <p className="text-gray-500 max-w-md mx-auto px-4">
            Check back soon! We&apos;re always adding new properties.
          </p>
        </div>
      )}

      {/* Sold Properties Section */}
      {showSoldSection && soldProperties.length > 0 && (
        <div className="mt-12 sm:mt-16 lg:mt-20">
          <div className="border-t border-gray-200 pt-8 sm:pt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Recently Sold
            </h2>
            <p className="text-gray-500 mb-6 sm:mb-8 text-sm sm:text-base">
              Check out these properties that found their new owners
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {soldProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      <PropertyInquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        property={selectedProperty}
      />
    </>
  );
}
