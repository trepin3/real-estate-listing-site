"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save, Trash2, AlertCircle } from "lucide-react";
import ImageUploader from "./ImageUploader";
import { generateSlug } from "@/lib/utils";
import type { Property, PropertyImage } from "@prisma/client";

type PropertyWithImages = Property & {
  images: PropertyImage[];
};

interface PropertyFormProps {
  property?: PropertyWithImages;
  isEditing?: boolean;
}

const propertyTypes = [
  { value: "SINGLE_FAMILY", label: "Single Family Home" },
  { value: "CONDO", label: "Condo" },
  { value: "TOWNHOUSE", label: "Townhouse" },
  { value: "MULTI_FAMILY", label: "Multi-Family" },
  { value: "LAND", label: "Land" },
  { value: "COMMERCIAL", label: "Commercial" },
  { value: "OTHER", label: "Other" },
];

const statusOptions = [
  { value: "ACTIVE", label: "Active" },
  { value: "DRAFT", label: "Draft" },
  { value: "PENDING", label: "Pending" },
  { value: "SOLD", label: "Sold" },
];

interface FormImage {
  id?: string;
  url: string;
  altText?: string;
  isPrimary: boolean;
  sortOrder: number;
  file?: File;
  isUploading?: boolean;
}

export default function PropertyForm({
  property,
  isEditing = false,
}: PropertyFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: property?.title || "",
    slug: property?.slug || "",
    description: property?.description || "",
    price: property?.price?.toString() || "",
    address: property?.address || "",
    city: property?.city || "",
    state: property?.state || "AZ",
    zipCode: property?.zipCode || "",
    bedrooms: property?.bedrooms?.toString() || "",
    bathrooms: property?.bathrooms?.toString() || "",
    squareFeet: property?.squareFeet?.toString() || "",
    lotSize: property?.lotSize || "",
    yearBuilt: property?.yearBuilt?.toString() || "",
    propertyType: property?.propertyType || "SINGLE_FAMILY",
    status: property?.status || "DRAFT",
    featured: property?.featured || false,
  });

  const [images, setImages] = useState<FormImage[]>(
    property?.images?.map((img) => ({
      id: img.id,
      url: img.url,
      altText: img.altText || undefined,
      isPrimary: img.isPrimary,
      sortOrder: img.sortOrder,
    })) || []
  );

  const handleTitleChange = (title: string) => {
    setFormData((prev) => ({
      ...prev,
      title,
      slug: isEditing ? prev.slug : generateSlug(title),
    }));
  };

  const handleUpload = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    const data = await response.json();
    return data.url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price) || 0,
        bedrooms: formData.bedrooms ? parseInt(formData.bedrooms) : null,
        bathrooms: formData.bathrooms ? parseFloat(formData.bathrooms) : null,
        squareFeet: formData.squareFeet ? parseInt(formData.squareFeet) : null,
        yearBuilt: formData.yearBuilt ? parseInt(formData.yearBuilt) : null,
        images: images.map((img, index) => ({
          id: img.id,
          url: img.url,
          altText: img.altText,
          isPrimary: img.isPrimary,
          sortOrder: index,
        })),
      };

      const url = isEditing
        ? `/api/properties/${property?.id}`
        : "/api/properties";
      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to save property");
      }

      router.push("/admin/properties");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this property?")) return;

    setIsLoading(true);
    try {
      const response = await fetch(`/api/properties/${property?.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete property");
      }

      router.push("/admin/properties");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
      {error && (
        <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Basic Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Basic Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="sm:col-span-2">
            <label className="admin-label">Property Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="admin-input"
              placeholder="e.g., Mountain View Retreat"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="admin-label">URL Slug</label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) =>
                setFormData({ ...formData, slug: generateSlug(e.target.value) })
              }
              className="admin-input"
              placeholder="mountain-view-retreat"
            />
            <p className="text-xs text-gray-500 mt-1">
              This will be used in the property URL
            </p>
          </div>

          <div className="sm:col-span-2">
            <label className="admin-label">Description *</label>
            <textarea
              required
              rows={5}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="admin-input resize-none"
              placeholder="Describe the property features, amenities, and highlights..."
            />
          </div>

          <div>
            <label className="admin-label">Price *</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                $
              </span>
              <input
                type="number"
                required
                min="0"
                step="1"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                className="admin-input pl-7"
                placeholder="425000"
              />
            </div>
          </div>

          <div>
            <label className="admin-label">Property Type *</label>
            <select
              value={formData.propertyType}
              onChange={(e) =>
                setFormData({ ...formData, propertyType: e.target.value })
              }
              className="admin-input"
            >
              {propertyTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="admin-label">Status *</label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
              className="admin-input"
            >
              {statusOptions.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) =>
                setFormData({ ...formData, featured: e.target.checked })
              }
              className="h-4 w-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
            />
            <label htmlFor="featured" className="text-sm text-gray-700">
              Featured property (shows on homepage)
            </label>
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Location</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="sm:col-span-2">
            <label className="admin-label">Street Address *</label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="admin-input"
              placeholder="123 Pine Ridge Road"
            />
          </div>

          <div>
            <label className="admin-label">City *</label>
            <input
              type="text"
              required
              value={formData.city}
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
              className="admin-input"
              placeholder="Payson"
            />
          </div>

          <div>
            <label className="admin-label">State *</label>
            <input
              type="text"
              required
              value={formData.state}
              onChange={(e) =>
                setFormData({ ...formData, state: e.target.value })
              }
              className="admin-input"
              placeholder="AZ"
            />
          </div>

          <div>
            <label className="admin-label">ZIP Code *</label>
            <input
              type="text"
              required
              value={formData.zipCode}
              onChange={(e) =>
                setFormData({ ...formData, zipCode: e.target.value })
              }
              className="admin-input"
              placeholder="85541"
            />
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Property Details
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          <div>
            <label className="admin-label">Bedrooms</label>
            <input
              type="number"
              min="0"
              value={formData.bedrooms}
              onChange={(e) =>
                setFormData({ ...formData, bedrooms: e.target.value })
              }
              className="admin-input"
              placeholder="3"
            />
          </div>

          <div>
            <label className="admin-label">Bathrooms</label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={formData.bathrooms}
              onChange={(e) =>
                setFormData({ ...formData, bathrooms: e.target.value })
              }
              className="admin-input"
              placeholder="2"
            />
          </div>

          <div>
            <label className="admin-label">Square Feet</label>
            <input
              type="number"
              min="0"
              value={formData.squareFeet}
              onChange={(e) =>
                setFormData({ ...formData, squareFeet: e.target.value })
              }
              className="admin-input"
              placeholder="1850"
            />
          </div>

          <div>
            <label className="admin-label">Lot Size</label>
            <input
              type="text"
              value={formData.lotSize}
              onChange={(e) =>
                setFormData({ ...formData, lotSize: e.target.value })
              }
              className="admin-input"
              placeholder="0.5 acres"
            />
          </div>

          <div>
            <label className="admin-label">Year Built</label>
            <input
              type="number"
              min="1800"
              max={new Date().getFullYear()}
              value={formData.yearBuilt}
              onChange={(e) =>
                setFormData({ ...formData, yearBuilt: e.target.value })
              }
              className="admin-input"
              placeholder="2005"
            />
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Property Images
        </h2>
        <ImageUploader
          images={images}
          onImagesChange={setImages}
          onUpload={handleUpload}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
        {isEditing && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
          >
            <Trash2 className="h-5 w-5" />
            Delete Property
          </button>
        )}

        <div className="flex gap-3 sm:ml-auto">
          <button
            type="button"
            onClick={() => router.back()}
            disabled={isLoading}
            className="flex-1 sm:flex-none px-6 py-2.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                {isEditing ? "Save Changes" : "Create Property"}
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
