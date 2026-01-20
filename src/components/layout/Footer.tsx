import Link from "next/link";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";

export default function Footer() {
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || "(555) 123-4567";
  const phoneNumberRaw = phoneNumber.replace(/\D/g, "");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">BB</span>
              </div>
              <span className="text-xl font-bold text-white">
                Bear Brothers Holdings
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner in Arizona real estate. We help families find
              their perfect mountain home.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/people/Bear-Brothers-Holdings-LLC/61586156451845/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/properties"
                  className="hover:text-white transition-colors"
                >
                  View Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${phoneNumberRaw}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-5 w-5 text-primary-500" />
                  {phoneNumber}
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@bearbrothersholdings.com"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-5 w-5 text-primary-500" />
                  info@bearbrothersholdings.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                  <span>Arizona Mountain Region</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; {currentYear} Bear Brothers Holdings LLC. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
