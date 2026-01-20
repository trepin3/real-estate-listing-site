"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import Image from "next/image";
import {
  Upload,
  X,
  GripVertical,
  Star,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadedImage {
  id?: string;
  url: string;
  altText?: string;
  isPrimary: boolean;
  sortOrder: number;
  file?: File;
  isUploading?: boolean;
}

interface ImageUploaderProps {
  images: UploadedImage[];
  onImagesChange: (images: UploadedImage[]) => void;
  onUpload?: (file: File) => Promise<string>;
  maxImages?: number;
}

export default function ImageUploader({
  images,
  onImagesChange,
  onUpload,
  maxImages = 20,
}: ImageUploaderProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      setUploadError(null);

      const remainingSlots = maxImages - images.length;
      const filesToUpload = acceptedFiles.slice(0, remainingSlots);

      if (acceptedFiles.length > remainingSlots) {
        setUploadError(`Maximum ${maxImages} images allowed`);
      }

      for (const file of filesToUpload) {
        const tempUrl = URL.createObjectURL(file);
        const newImage: UploadedImage = {
          url: tempUrl,
          isPrimary: images.length === 0,
          sortOrder: images.length,
          file,
          isUploading: true,
        };

        onImagesChange([...images, newImage]);

        if (onUpload) {
          try {
            const uploadedUrl = await onUpload(file);
            onImagesChange((prev) =>
              prev.map((img) =>
                img.url === tempUrl
                  ? { ...img, url: uploadedUrl, isUploading: false, file: undefined }
                  : img
              )
            );
            URL.revokeObjectURL(tempUrl);
          } catch {
            setUploadError("Failed to upload image");
            onImagesChange((prev) => prev.filter((img) => img.url !== tempUrl));
            URL.revokeObjectURL(tempUrl);
          }
        } else {
          // If no upload handler, just mark as not uploading
          onImagesChange((prev) =>
            prev.map((img) =>
              img.url === tempUrl ? { ...img, isUploading: false } : img
            )
          );
        }
      }
    },
    [images, maxImages, onImagesChange, onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    // If we removed the primary image, make the first one primary
    if (images[index].isPrimary && newImages.length > 0) {
      newImages[0].isPrimary = true;
    }
    // Update sort orders
    newImages.forEach((img, i) => (img.sortOrder = i));
    onImagesChange(newImages);
  };

  const setPrimary = (index: number) => {
    const newImages = images.map((img, i) => ({
      ...img,
      isPrimary: i === index,
    }));
    onImagesChange(newImages);
  };

  const moveImage = (fromIndex: number, toIndex: number) => {
    const newImages = [...images];
    const [movedImage] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, movedImage);
    newImages.forEach((img, i) => (img.sortOrder = i));
    onImagesChange(newImages);
  };

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-xl p-6 sm:p-8 text-center cursor-pointer transition-colors",
          isDragActive
            ? "border-primary-500 bg-primary-50"
            : "border-gray-300 hover:border-gray-400"
        )}
      >
        <input {...getInputProps()} />
        <Upload
          className={cn(
            "h-10 w-10 mx-auto mb-3",
            isDragActive ? "text-primary-500" : "text-gray-400"
          )}
        />
        <p className="text-gray-600 font-medium">
          {isDragActive ? "Drop images here" : "Drag & drop images here"}
        </p>
        <p className="text-sm text-gray-500 mt-1">
          or click to browse (max {maxImages} images, 10MB each)
        </p>
      </div>

      {/* Error Message */}
      {uploadError && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={image.url}
              className={cn(
                "relative aspect-square rounded-lg overflow-hidden border-2 group",
                image.isPrimary ? "border-primary-500" : "border-gray-200"
              )}
            >
              <Image
                src={image.url}
                alt={image.altText || `Image ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />

              {/* Loading Overlay */}
              {image.isUploading && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
                </div>
              )}

              {/* Primary Badge */}
              {image.isPrimary && (
                <div className="absolute top-2 left-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" />
                  Primary
                </div>
              )}

              {/* Actions Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                {/* Drag Handle */}
                <button
                  type="button"
                  className="p-2 bg-white rounded-lg text-gray-700 hover:bg-gray-100"
                  title="Drag to reorder"
                >
                  <GripVertical className="h-4 w-4" />
                </button>

                {/* Set Primary */}
                {!image.isPrimary && (
                  <button
                    type="button"
                    onClick={() => setPrimary(index)}
                    className="p-2 bg-white rounded-lg text-gray-700 hover:bg-gray-100"
                    title="Set as primary image"
                  >
                    <Star className="h-4 w-4" />
                  </button>
                )}

                {/* Remove */}
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="p-2 bg-red-500 rounded-lg text-white hover:bg-red-600"
                  title="Remove image"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Move Buttons (for mobile) */}
              <div className="absolute bottom-2 left-2 right-2 flex justify-center gap-1 sm:hidden">
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => moveImage(index, index - 1)}
                    className="px-2 py-1 bg-white/90 rounded text-xs font-medium"
                  >
                    ← Move
                  </button>
                )}
                {index < images.length - 1 && (
                  <button
                    type="button"
                    onClick={() => moveImage(index, index + 1)}
                    className="px-2 py-1 bg-white/90 rounded text-xs font-medium"
                  >
                    Move →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Count */}
      <p className="text-sm text-gray-500">
        {images.length} of {maxImages} images uploaded
      </p>
    </div>
  );
}
