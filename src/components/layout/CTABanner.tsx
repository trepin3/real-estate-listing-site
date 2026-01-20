"use client";

import { Phone } from "lucide-react";

export default function CTABanner() {
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || "(555) 123-4567";
  const phoneNumberRaw = phoneNumber.replace(/\D/g, "");

  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-primary-600 text-white z-40 safe-area-inset-bottom">
      <a
        href={`tel:${phoneNumberRaw}`}
        className="flex items-center justify-center gap-3 py-4 px-4 font-semibold"
      >
        <Phone className="h-5 w-5 animate-pulse" />
        <span>Tap to Call: {phoneNumber}</span>
      </a>
    </div>
  );
}
