"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import LeadForm from "./LeadForm";
import { cn } from "@/lib/utils";
import type { Property } from "@prisma/client";

interface PropertyInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property | null;
}

export default function PropertyInquiryModal({
  isOpen,
  onClose,
  property,
}: PropertyInquiryModalProps) {
  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-end sm:items-center justify-center",
        "transition-opacity duration-300",
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          "relative bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl",
          "max-h-[90vh] overflow-y-auto",
          "transform transition-all duration-300",
          "animate-slide-up sm:animate-fade-in"
        )}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-4 flex items-center justify-between z-10">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            {property ? "Request Information" : "Contact Us"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 pb-8 sm:pb-6">
          <LeadForm
            propertyId={property?.id}
            propertyTitle={property?.title}
            onSuccess={onClose}
          />
        </div>

        {/* Mobile Safe Area Padding */}
        <div className="h-safe-area-inset-bottom sm:hidden" />
      </div>
    </div>
  );
}
