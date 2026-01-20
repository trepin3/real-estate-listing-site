import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PropertyForm from "@/components/admin/PropertyForm";

export default function NewPropertyPage() {
  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <div>
        <Link
          href="/admin/properties"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Properties
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Add New Property
        </h1>
        <p className="text-gray-500 mt-1">
          Fill in the details below to create a new property listing
        </p>
      </div>

      {/* Form */}
      <PropertyForm />
    </div>
  );
}
