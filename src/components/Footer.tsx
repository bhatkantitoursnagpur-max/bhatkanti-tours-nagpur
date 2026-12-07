import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Instagram, Facebook, Youtube } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS, buildWhatsappUrl } from '../data/catalog';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-2">
            <BrandLogo dark />
            <p className="max-w-md text-sm leading-relaxed text-sky-200 font-medium">
              &ldquo;{BUSINESS.tagline}&rdquo;
            </p>
            <p className="max-w-lg text-xs leading-relaxed text-slate-400">
              Trusted Nagpur-based travel agency crafting family vacations, honeymoon getaways, group tours, and personalized holidays across Pachmarhi, Himachal Pradesh, Kashmir, and Konkan.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bhatkanti Tours Nagpur on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-sky-300 hover:bg-orange-500 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bhatkanti Tours Nagpur on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-sky-300 hover:bg-sky-500 hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bhatkanti Tours Nagpur on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-sky-300 hover:bg-red-600 hover:text-white transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-sky-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#about" className="hover:text-sky-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-sky-400 transition-colors">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-sky-400 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-sky-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-sky-400 transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-sky-400 mt-0.5 shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-white break-all transition-colors">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {BUSINESS.whatsappNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-orange-400 mt-0.5 shrink-0" />
                <span>{BUSINESS.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-navy-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {year} {BUSINESS.name}. All rights reserved.</p>
          <p>
            Actual itineraries, hotel availability &amp; pricing are finalized upon booking confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
