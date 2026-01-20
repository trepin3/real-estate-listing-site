import { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import LeadForm from "@/components/lead/LeadForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Bear Brothers Holdings LLC. We're here to help you find your perfect Arizona mountain property.",
};

export default function ContactPage() {
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || "(555) 123-4567";
  const phoneNumberRaw = phoneNumber.replace(/\D/g, "");

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            Contact Us
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Have questions about a property or interested in working with us?
            We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Send Us a Message
            </h2>
            <LeadForm />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Quick Contact */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Get In Touch
              </h2>

              <div className="space-y-5">
                <a
                  href={`tel:${phoneNumberRaw}`}
                  className="flex items-center gap-4 p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors group"
                >
                  <div className="p-3 bg-primary-600 rounded-lg group-hover:bg-primary-700 transition-colors">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Call Us</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {phoneNumber}
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@bearbrothersholdings.com"
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                >
                  <div className="p-3 bg-gray-600 rounded-lg group-hover:bg-gray-700 transition-colors">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email Us</p>
                    <p className="text-lg font-semibold text-gray-900">
                      info@bearbrothersholdings.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="p-3 bg-gray-600 rounded-lg">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Service Area</p>
                    <p className="text-lg font-semibold text-gray-900">
                      Arizona Mountain Region
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Business Hours
                </h3>
              </div>
              <div className="space-y-2 text-sm sm:text-base">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-medium">By Appointment</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-primary-900 text-white rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
              <p className="text-primary-200 text-sm mb-4">
                Stay updated with our latest properties and news on social
                media.
              </p>
              <a
                href="https://www.facebook.com/people/Bear-Brothers-Holdings-LLC/61586156451845/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-primary-900 px-4 py-2 rounded-lg font-medium hover:bg-primary-50 transition-colors"
              >
                Follow on Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
