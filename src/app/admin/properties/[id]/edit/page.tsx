import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Eye } from "lucide-react";
import { prisma } from "@/lib/prisma";
import PropertyForm from "@/components/admin/PropertyForm";

interface Props {
  params: { id: string };
}

async function getProperty(id: string) {
  return prisma.property.findUnique({
    where: { id },
    include: {
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
    },
  });
}

export default async function EditPropertyPage({ params }: Props) {
  const property = await getProperty(params.id);

  if (!property) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/admin/properties"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Properties
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Edit Property
            </h1>
            <p className="text-gray-500 mt-1">{property.title}</p>
          </div>
          <Link
            href={`/properties/${property.slug}`}
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors"
          >
            <Eye className="h-5 w-5" />
            View Live
          </Link>
        </div>
      </div>

      {/* Form */}
      <PropertyForm property={property} isEditing />
    </div>
  );
}
