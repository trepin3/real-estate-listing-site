"use client";

import { useState } from "react";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeadFormProps {
  propertyId?: string;
  propertyTitle?: string;
  onSuccess?: () => void;
  className?: string;
  variant?: "default" | "compact";
}

export default function LeadForm({
  propertyId,
  propertyTitle,
  onSuccess,
  className,
  variant = "default",
}: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          propertyId,
          source: "website",
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to submit");
      }

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });

      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "text-center py-8 px-4",
          variant === "compact" ? "py-6" : "py-8",
          className
        )}
      >
        <CheckCircle className="h-12 w-12 sm:h-16 sm:w-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
          Thank You!
        </h3>
        <p className="text-gray-600 text-sm sm:text-base">
          We&apos;ve received your inquiry and will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
      {propertyTitle && variant === "default" && (
        <div className="mb-4 p-3 bg-primary-50 rounded-lg">
          <p className="text-sm text-primary-700">
            Inquiring about: <strong>{propertyTitle}</strong>
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Name Field */}
      <div>
        <label
          htmlFor="lead-name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="lead-name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-base"
          placeholder="John Smith"
          disabled={status === "loading"}
        />
      </div>

      {/* Email Field */}
      <div>
        <label
          htmlFor="lead-email"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="lead-email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-base"
          placeholder="john@example.com"
          disabled={status === "loading"}
        />
      </div>

      {/* Phone Field */}
      <div>
        <label
          htmlFor="lead-phone"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Phone Number
        </label>
        <input
          type="tel"
          id="lead-phone"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-base"
          placeholder="(555) 123-4567"
          disabled={status === "loading"}
        />
      </div>

      {/* Message Field - Only show in default variant */}
      {variant === "default" && (
        <div>
          <label
            htmlFor="lead-message"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Message (Optional)
          </label>
          <textarea
            id="lead-message"
            rows={3}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-base resize-none"
            placeholder="I'm interested in learning more about this property..."
            disabled={status === "loading"}
          />
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white py-3 sm:py-4 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 text-base"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending...
          </>
        ) : (
          "Get More Information"
        )}
      </button>

      <p className="text-xs text-gray-500 text-center">
        By submitting, you agree to be contacted about this property.
      </p>
    </form>
  );
}
