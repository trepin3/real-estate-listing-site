"use client";

import { useState } from "react";
import PropertyInquiryModal from "@/components/lead/PropertyInquiryModal";
import type { Property } from "@prisma/client";

interface PropertyInquiryButtonProps {
  property: Property;
}

export default function PropertyInquiryButton({
  property,
}: PropertyInquiryButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
      >
        Request Information
      </button>
      <PropertyInquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        property={property}
      />
    </>
  );
}
