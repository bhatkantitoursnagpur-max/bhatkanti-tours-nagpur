import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Clock, Eye, Filter, Info, MapPin, MessageCircle, Search, Users } from 'lucide-react';
import { DESTINATIONS, TOUR_PACKAGES, buildPackageWhatsappUrl } from '../data/catalog';
import { PackageDetailModal } from '../components/PackageDetailModal';
import type { TourPackage } from '../types/travel';

const TRAVELLER_FILTERS = [
  'All Travellers',
  'Family Tour',
  'Couple Tour',
  'Honeymoon',
  'Friends Group',
  'Corporate Tour',
  'Customized Tour',
];

export function PackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDest = searchParams.get('destination') || 'All';
  const [selectedDest, setSelectedDest] = useState<string>(initialDest);
  const [selectedTraveller, setSelectedTraveller] = useState<string>('All Travellers');
  const [query, setQuery] = useState<string>('');
  const [activePackage, setActivePackage] = useState<TourPackage | null>(null);

  useEffect(() => {
    const paramDest = searchParams.get('destination');
    if (paramDest) {
      setSelectedDest(paramDest);
    }
  }, [searchParams]);

  const handleDestChange = (dest: string) => {
    setSelectedDest(dest);
    if (dest === 'All') {
      searchParams.delete('destination');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ destination: dest }, { replace: true });
    }
  };

  const filteredPackages = useMemo(() => {
    return TOUR_PACKAGES.filter((pkg) => {
      const matchesDest =
        selectedDest === 'All' || pkg.destination.toLowerCase() === selectedDest.toLowerCase();
      const matchesTraveller =
        selectedTraveller === 'All Travellers' || pkg.travellerTags.includes(selectedTraveller);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.attractions.some((a) => a.toLowerCase().includes(q)) ||
        pkg.suitableFor.toLowerCase().includes(q);
      return matchesDest && matchesTraveller && matchesQuery;
    });
  }, [selectedDest, selectedTraveller, query]);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-navy-900 to-sky-800 text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block rounded-full bg-white/10 border border-white/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-gold-400">
            16 Curated Holidays Across 4 Destinations
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
            Our Tour Packages
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-sky-100">
            Explore thoughtfully planned itineraries across Pachmarhi, Himachal Pradesh, Kashmir, and Konkan. Every tour is customizable—request your custom quote today.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Destination Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleDestChange('All')}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedDest === 'All'
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                All Destinations (16)
              </button>
              {DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleDestChange(dest.name)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    selectedDest.toLowerCase() === dest.name.toLowerCase()
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  {dest.name} (4)
                </button>
              ))}
            </div>

            {/* Search & Traveller Filter */}
            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-56">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search place or attraction..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                <select
                  value={selectedTraveller}
                  onChange={(e) => setSelectedTraveller(e.target.value)}
                  aria-label="Filter by traveller type"
                  className="rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 py-2 text-sm font-medium text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"
                >
                  {TRAVELLER_FILTERS.map((tf) => (
                    <option key={tf} value={tf}>
                      {tf}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Transparent Pricing & Confirmation Policy Notice */}
          <div className="flex items-start gap-2 rounded-xl bg-sky-50 border border-sky-200/80 px-4 py-2.5 text-xs text-navy-900">
            <Info className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
            <p>
              <strong>Custom Quotes Only:</strong> We never display guessed or fixed prices. Accommodation, transportation, and meal inclusions are provided after confirmation. Actual itinerary, availability, and pricing are subject to confirmation.
            </p>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="mb-6 text-sm font-semibold text-slate-600">
          Showing <span className="text-navy-900 font-bold">{filteredPackages.length}</span> tour package
          {filteredPackages.length === 1 ? '' : 's'}
        </p>

        {filteredPackages.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center space-y-3">
            <p className="font-display text-xl font-bold text-navy-900">
              No packages matched your filter
            </p>
            <p className="text-sm text-slate-600">
              Try resetting your filters or send us a customized tour request!
            </p>
            <button
              type="button"
              onClick={() => {
                handleDestChange('All');
                setSelectedTraveller('All Travellers');
                setQuery('');
              }}
              className="mt-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Package Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={pkg.image}
                    onError={(e) => {
                      e.currentTarget.src = pkg.fallbackImage;
                    }}
                    alt={`${pkg.name} - ${pkg.destination}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-navy-900/85 backdrop-blur-xs px-3 py-1 text-xs font-bold text-white">
                    <MapPin className="h-3.5 w-3.5 text-orange-400" />
                    {pkg.destination}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-xs font-extrabold text-navy-950 shadow-sm">
                    <Clock className="h-3.5 w-3.5" />
                    {pkg.duration}
                  </span>
                </div>

                {/* Package Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-extrabold text-navy-900 group-hover:text-sky-700 transition-colors">
                    {pkg.name}
                  </h2>

                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700">
                    <Users className="h-3.5 w-3.5 shrink-0" />
                    Suitable for: {pkg.suitableFor}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {pkg.summary}
                  </p>

                  {/* Highlights */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pkg.attractions.map((attr) => (
                      <span
                        key={attr}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {attr}
                      </span>
                    ))}
                  </div>

                  {/* Price Placeholder Badge */}
                  <div className="mt-5 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-900">Contact for Best Price</span>
                    <span className="text-[11px] font-semibold text-orange-600">Get a Custom Quote</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setActivePackage(pkg)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy-900/20 bg-slate-50 px-3 py-2.5 text-xs sm:text-sm font-bold text-navy-900 hover:bg-navy-900 hover:text-white transition-colors cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                      View Details
                    </button>
                    <Link
                      to={`/contact?destination=${encodeURIComponent(pkg.destination)}&package=${encodeURIComponent(pkg.name)}`}
                      className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:brightness-105 transition-all"
                    >
                      Enquire Now
                    </Link>
                  </div>

                  <a
                    href={buildPackageWhatsappUrl(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-600 hover:text-white transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp Enquiry for {pkg.name}
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <PackageDetailModal pkg={activePackage} onClose={() => setActivePackage(null)} />
    </div>
  );
}
