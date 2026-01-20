"use client";

import { useState } from "react";
import {
  Save,
  Loader2,
  CheckCircle,
  Building2,
  Bell,
  Mail,
  Phone,
  Globe,
} from "lucide-react";
import type { SiteSettings } from "@prisma/client";

interface SettingsFormProps {
  settings: SiteSettings;
}

export default function SettingsForm({ settings }: SettingsFormProps) {
  const [formData, setFormData] = useState({
    companyName: settings.companyName,
    phoneNumber: settings.phoneNumber,
    email: settings.email,
    ctaText: settings.ctaText,
    aboutText: settings.aboutText || "",
    address: settings.address || "",
    facebookUrl: settings.facebookUrl || "",
    instagramUrl: settings.instagramUrl || "",
    notificationEmail: settings.notificationEmail || "",
    notificationPhone: settings.notificationPhone || "",
    enableEmailNotifications: settings.enableEmailNotifications,
    enableSmsNotifications: settings.enableSmsNotifications,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSaved(false);

    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (error) {
      console.error("Failed to save settings:", error);
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Company Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Building2 className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Company Information
            </h2>
            <p className="text-sm text-gray-500">
              This info appears on your website
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="sm:col-span-2">
            <label className="admin-label">Company Name</label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) =>
                setFormData({ ...formData, companyName: e.target.value })
              }
              className="admin-input"
            />
          </div>

          <div>
            <label className="admin-label">Display Phone Number</label>
            <input
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) =>
                setFormData({ ...formData, phoneNumber: e.target.value })
              }
              className="admin-input"
              placeholder="(555) 123-4567"
            />
            <p className="text-xs text-gray-500 mt-1">
              Shown on website and in Call Now buttons
            </p>
          </div>

          <div>
            <label className="admin-label">Contact Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="admin-input"
              placeholder="info@example.com"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="admin-label">Business Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="admin-input"
              placeholder="123 Main St, City, AZ 12345"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="admin-label">CTA Button Text</label>
            <input
              type="text"
              value={formData.ctaText}
              onChange={(e) =>
                setFormData({ ...formData, ctaText: e.target.value })
              }
              className="admin-input"
              placeholder="Interested? Let's Talk!"
            />
            <p className="text-xs text-gray-500 mt-1">
              Text shown on property inquiry buttons
            </p>
          </div>
        </div>
      </div>

      {/* Notification Settings - Very Clear */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-yellow-100 rounded-lg">
            <Bell className="h-5 w-5 text-yellow-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Lead Notifications
            </h2>
            <p className="text-sm text-gray-500">
              Get notified when someone inquires about a property
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Email Notifications */}
          <div className="p-4 bg-gray-50 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900">Email Alerts</p>
                  <p className="text-sm text-gray-500">
                    Receive email when new leads come in
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.enableEmailNotifications}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      enableEmailNotifications: e.target.checked,
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            {formData.enableEmailNotifications && (
              <div>
                <label className="admin-label">
                  Send email notifications to
                </label>
                <input
                  type="email"
                  value={formData.notificationEmail}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      notificationEmail: e.target.value,
                    })
                  }
                  className="admin-input"
                  placeholder="your-email@example.com"
                />
              </div>
            )}
          </div>

          {/* SMS Notifications */}
          <div className="p-4 bg-gray-50 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900">
                    Text Message Alerts
                  </p>
                  <p className="text-sm text-gray-500">
                    Receive SMS when new leads come in (requires Twilio)
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.enableSmsNotifications}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      enableSmsNotifications: e.target.checked,
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            {formData.enableSmsNotifications && (
              <div>
                <label className="admin-label">Send text messages to</label>
                <input
                  type="tel"
                  value={formData.notificationPhone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      notificationPhone: e.target.value,
                    })
                  }
                  className="admin-input"
                  placeholder="+1 (555) 123-4567"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Include country code for international numbers
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Globe className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Social Media</h2>
            <p className="text-sm text-gray-500">
              Links to your social profiles
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="admin-label">Facebook URL</label>
            <input
              type="url"
              value={formData.facebookUrl}
              onChange={(e) =>
                setFormData({ ...formData, facebookUrl: e.target.value })
              }
              className="admin-input"
              placeholder="https://facebook.com/yourpage"
            />
          </div>

          <div>
            <label className="admin-label">Instagram URL</label>
            <input
              type="url"
              value={formData.instagramUrl}
              onChange={(e) =>
                setFormData({ ...formData, instagramUrl: e.target.value })
              }
              className="admin-input"
              placeholder="https://instagram.com/yourprofile"
            />
          </div>
        </div>
      </div>

      {/* Save Button - Always Visible */}
      <div className="sticky bottom-4 sm:bottom-6">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            {saved && (
              <>
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-green-600 font-medium">
                  Settings saved!
                </span>
              </>
            )}
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Save Settings
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
