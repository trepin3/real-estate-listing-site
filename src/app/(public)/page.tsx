import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, Home, Users, Award } from "lucide-react";
import { prisma } from "@/lib/prisma";
import PropertyCard from "@/components/property/PropertyCard";

async function getFeaturedProperties() {
  return prisma.property.findMany({
    where: {
      status: "ACTIVE",
      featured: true,
    },
    include: {
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    take: 3,
  });
}

export default async function HomePage() {
  const featuredProperties = await getFeaturedProperties();
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || "(555) 123-4567";
  const phoneNumberRaw = phoneNumber.replace(/\D/g, "");

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
              Find Your Perfect Arizona Mountain Home
            </h1>
            <p className="text-lg sm:text-xl text-primary-100 mb-6 sm:mb-8 leading-relaxed">
              Bear Brothers Holdings LLC helps families discover their dream
              properties in Arizona&apos;s beautiful mountain communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/properties"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary-900 px-6 py-3 sm:py-4 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                View Properties
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href={`tel:${phoneNumberRaw}`}
                className="inline-flex items-center justify-center gap-2 bg-primary-700 text-white px-6 py-3 sm:py-4 rounded-lg font-semibold hover:bg-primary-600 transition-colors border border-primary-500"
              >
                <Phone className="h-5 w-5" />
                Call {phoneNumber}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      {featuredProperties.length > 0 && (
        <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Featured Properties
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore our hand-picked selection of exceptional Arizona
                mountain homes
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="text-center mt-8 sm:mt-12">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold"
              >
                View All Properties
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Why Choose Bear Brothers Holdings?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We&apos;re committed to helping you find the perfect property
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="text-center p-6 rounded-xl bg-white shadow-sm border border-gray-100">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-xl mb-4">
                <Home className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Quality Properties
              </h3>
              <p className="text-gray-600">
                We carefully select properties that meet our high standards for
                value and potential.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-white shadow-sm border border-gray-100">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-xl mb-4">
                <Users className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Family-Owned
              </h3>
              <p className="text-gray-600">
                As a family business, we treat every client like family and
                prioritize your needs.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-white shadow-sm border border-gray-100">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-xl mb-4">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Local Expertise
              </h3>
              <p className="text-gray-600">
                Deep knowledge of Arizona mountain communities helps us find
                your ideal location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-primary-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to Find Your Dream Home?
          </h2>
          <p className="text-primary-200 mb-8 max-w-2xl mx-auto">
            Get in touch with us today and let us help you discover the perfect
            Arizona mountain property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary-900 px-8 py-4 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              Contact Us
            </Link>
            <a
              href={`tel:${phoneNumberRaw}`}
              className="inline-flex items-center justify-center gap-2 bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-600 transition-colors border border-primary-500"
            >
              <Phone className="h-5 w-5" />
              {phoneNumber}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
