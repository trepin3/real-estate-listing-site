import { Metadata } from "next";
import Link from "next/link";
import { Heart, Users, Mountain, Phone, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Bear Brothers Holdings LLC - a family-owned Arizona real estate company dedicated to helping families find their perfect mountain home.",
};

export default function AboutPage() {
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || "(555) 123-4567";
  const phoneNumberRaw = phoneNumber.replace(/\D/g, "");

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About Bear Brothers Holdings
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto text-base sm:text-lg">
            We&apos;re a family-owned real estate company with a passion for
            Arizona&apos;s beautiful mountain communities.
          </p>
        </div>

        {/* Our Story */}
        <div className="mb-12 sm:mb-16">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 sm:p-8 lg:p-12">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="prose prose-gray max-w-none text-sm sm:text-base text-gray-600 space-y-4">
                <p>
                  Bear Brothers Holdings LLC was founded with a simple mission:
                  to help families discover the joy of owning property in
                  Arizona&apos;s stunning mountain regions. As natives to the
                  area, we fell in love with the pine forests, cool mountain
                  air, and tight-knit communities that make this region so
                  special.
                </p>
                <p>
                  We understand that buying a home is more than just a
                  transaction—it&apos;s about finding a place where memories
                  will be made, where families can gather, and where you can
                  truly feel at peace. That&apos;s why we take the time to
                  understand what our clients are looking for and work
                  tirelessly to match them with the perfect property.
                </p>
                <p>
                  Whether you&apos;re looking for a full-time residence, a
                  weekend getaway cabin, or an investment property, we have the
                  local expertise and dedication to help you achieve your real
                  estate goals.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-12 sm:mb-16">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-8">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-red-100 text-red-600 rounded-xl mb-4">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Family First
              </h3>
              <p className="text-gray-600 text-sm">
                As a family business, we treat every client like family. Your
                satisfaction and well-being are our top priorities.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 text-blue-600 rounded-xl mb-4">
                <Users className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Community Focused
              </h3>
              <p className="text-gray-600 text-sm">
                We&apos;re invested in the communities we serve. When you buy
                from us, you&apos;re supporting local Arizona businesses.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 text-green-600 rounded-xl mb-4">
                <Mountain className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Local Expertise
              </h3>
              <p className="text-gray-600 text-sm">
                Our deep knowledge of Arizona mountain communities helps us find
                the perfect property for your needs.
              </p>
            </div>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mb-12 sm:mb-16">
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-6 sm:p-8 lg:p-12">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 text-center">
              Areas We Serve
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                "Payson",
                "Show Low",
                "Pinetop-Lakeside",
                "Heber-Overgaard",
                "Pine",
                "Strawberry",
              ].map((area) => (
                <div
                  key={area}
                  className="bg-white rounded-lg py-3 px-4 text-center font-medium text-gray-900 shadow-sm"
                >
                  {area}
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 mt-6 text-sm">
              And other beautiful Arizona mountain communities
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary-900 text-white rounded-2xl p-6 sm:p-8 lg:p-12 text-center">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">
            Ready to Find Your Mountain Home?
          </h2>
          <p className="text-primary-200 max-w-2xl mx-auto mb-8">
            Let us help you discover the perfect property in Arizona&apos;s
            beautiful mountain communities. Contact us today to get started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary-900 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              View Properties
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={`tel:${phoneNumberRaw}`}
              className="inline-flex items-center justify-center gap-2 bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors border border-primary-500"
            >
              <Phone className="h-5 w-5" />
              Call {phoneNumber}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
