import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, MapPin, MessageCircle, Users, X, Info } from 'lucide-react';
import { buildPackageWhatsappUrl } from '../data/catalog';
import type { TourPackage } from '../types/travel';

interface PackageDetailModalProps {
  pkg: TourPackage | null;
  onClose: () => void;
}

export function PackageDetailModal({ pkg, onClose }: PackageDetailModalProps) {
  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-60 sm:h-72 w-full overflow-hidden">
          <img
            src={pkg.image}
            onError={(e) => {
              e.currentTarget.src = pkg.fallbackImage;
            }}
            alt={`${pkg.name} - ${pkg.destination}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full bg-white/90 p-2 text-navy-900 shadow-md hover:bg-white cursor-pointer"
            aria-label="Close package details"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold uppercase tracking-wide">
              <MapPin className="h-3.5 w-3.5" />
              {pkg.destination}
            </span>
            <h2 id="pkg-modal-title" className="mt-2 font-display text-2xl sm:text-3xl font-extrabold">
              {pkg.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-sky-100">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gold-400" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-sky-300" />
                Suitable for: {pkg.suitableFor}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-slate-700 leading-relaxed">{pkg.summary}</p>

          {/* Key Attractions */}
          <div>
            <h3 className="font-display text-base font-bold text-navy-900 mb-2.5">
              Key Highlights &amp; Attractions
            </h3>
            <div className="flex flex-wrap gap-2">
              {pkg.attractions.map((attr) => (
                <span
                  key={attr}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-semibold text-navy-900"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-sky-600" />
                  {attr}
                </span>
              ))}
            </div>
          </div>

          {/* Sample Day-by-Day Itinerary */}
          <div>
            <h3 className="font-display text-base font-bold text-navy-900 mb-3 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-orange-500" />
              Sample Itinerary Overview
            </h3>
            <div className="space-y-3 border-l-2 border-sky-200 pl-4">
              {pkg.sampleItinerary.map((item) => (
                <div key={item.day} className="relative">
                  <span className="absolute -left-[23px] top-1.5 h-3 w-3 rounded-full bg-orange-500 ring-4 ring-white" />
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-600">{item.day}</p>
                  <h4 className="font-semibold text-navy-900 text-sm">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions & Confirmation Disclaimer */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs sm:text-sm text-amber-950 space-y-1.5">
            <p className="font-bold flex items-center gap-1.5">
              <Info className="h-4 w-4 text-orange-600 shrink-0" />
              Pricing, Inclusions &amp; Confirmation Policy
            </p>
            <p>
              <strong>Quote:</strong> Contact for Best Price / Get a Custom Quote (tailored to your travel dates, room count, and group size).
            </p>
            <p>
              <strong>Inclusions:</strong> Accommodation, transportation, and meal inclusions are provided strictly after booking confirmation. Actual itinerary, hotel availability, and final pricing are subject to confirmation.
            </p>
          </div>

          {/* Modal CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to={`/contact?destination=${encodeURIComponent(pkg.destination)}&package=${encodeURIComponent(pkg.name)}`}
              onClick={onClose}
              className="flex-1 rounded-xl bg-gradient-to-r from-navy-900 to-sky-700 px-5 py-3.5 text-center text-sm font-bold text-white shadow-md hover:brightness-110 transition-all"
            >
              Get a Custom Quote / Enquire Now
            </Link>
            <a
              href={buildPackageWhatsappUrl(pkg)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-md hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp for This Package
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
