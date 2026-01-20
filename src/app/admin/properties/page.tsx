import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Building2, Edit, Eye, Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatPrice, formatDate } from "@/lib/utils";

async function getProperties() {
  return prisma.property.findMany({
    include: {
      images: {
        where: { isPrimary: true },
        take: 1,
      },
      _count: {
        select: { leads: true },
      },
    },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });
}

export const dynamic = "force-dynamic";

export default async function PropertiesPage() {
  const properties = await getProperties();

  const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-700",
    SOLD: "bg-red-100 text-red-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    DRAFT: "bg-gray-100 text-gray-700",
  };

  return (
    <div className="space-y-6">
      {/* Header with Clear CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Properties
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your property listings
          </p>
        </div>
        <Link
          href="/admin/properties/new"
          className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-3 rounded-lg font-semibold transition-colors shadow-sm"
        >
          <Plus className="h-5 w-5" />
          Add New Property
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <p className="text-2xl font-bold text-gray-900">
            {properties.filter((p) => p.status === "ACTIVE").length}
          </p>
          <p className="text-sm text-gray-500">Active Listings</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <p className="text-2xl font-bold text-gray-900">
            {properties.filter((p) => p.status === "SOLD").length}
          </p>
          <p className="text-sm text-gray-500">Sold</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <p className="text-2xl font-bold text-gray-900">
            {properties.filter((p) => p.status === "DRAFT").length}
          </p>
          <p className="text-sm text-gray-500">Drafts</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-200">
          <p className="text-2xl font-bold text-gray-900">
            {properties.reduce((sum, p) => sum + p._count.leads, 0)}
          </p>
          <p className="text-sm text-gray-500">Total Inquiries</p>
        </div>
      </div>

      {/* Properties List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {properties.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {properties.map((property) => {
              const primaryImage = property.images[0];
              return (
                <div
                  key={property.id}
                  className="p-4 sm:p-5 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex gap-4">
                    {/* Thumbnail */}
                    <div className="relative w-20 h-20 sm:w-28 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                      {primaryImage ? (
                        <Image
                          src={primaryImage.url}
                          alt={property.title}
                          fill
                          className="object-cover"
                          sizes="112px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Building2 className="h-8 w-8 text-gray-300" />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 truncate">
                            {property.title}
                          </h3>
                          <p className="text-sm text-gray-500 truncate">
                            {property.city}, {property.state}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span
                            className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${statusColors[property.status]}`}
                          >
                            {property.status}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                        <span className="font-semibold text-primary-600">
                          {formatPrice(property.price.toString())}
                        </span>
                        {property._count.leads > 0 && (
                          <span className="text-gray-500">
                            {property._count.leads} inquir
                            {property._count.leads === 1 ? "y" : "ies"}
                          </span>
                        )}
                        <span className="text-gray-400">
                          Added {formatDate(property.createdAt)}
                        </span>
                      </div>

                      {/* Quick Actions - Very Obvious */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Link
                          href={`/admin/properties/${property.id}/edit`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 text-primary-700 hover:bg-primary-100 rounded-lg text-sm font-medium transition-colors"
                        >
                          <Edit className="h-4 w-4" />
                          Edit
                        </Link>
                        <Link
                          href={`/properties/${property.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                          View Live
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State - Clear Instructions */
          <div className="p-8 sm:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Building2 className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Properties Yet
            </h3>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              Get started by adding your first property listing. Include photos,
              details, and pricing to attract potential buyers.
            </p>
            <Link
              href="/admin/properties/new"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <Plus className="h-5 w-5" />
              Add Your First Property
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
