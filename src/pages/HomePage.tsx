import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Headphones,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
  Info,
} from 'lucide-react';
import { DESTINATIONS, buildWhatsappUrl } from '../data/catalog';

const WHY_CHOOSE_US = [
  {
    icon: Compass,
    title: 'Customized Tour Packages',
    desc: 'Tailor-made itineraries crafted around your preferred dates, pace, and travel style.',
  },
  {
    icon: Wallet,
    title: 'Affordable Travel Options',
    desc: 'Transparent custom quotes designed to deliver great value without hidden surprises.',
  },
  {
    icon: Users,
    title: 'Family-Friendly Holidays',
    desc: 'Thoughtfully paced schedules with comfortable stays suitable for kids and elders alike.',
  },
  {
    icon: ShieldCheck,
    title: 'Comfortable Travel Arrangements',
    desc: 'Reliable transport coordination and well-vetted accommodations upon confirmation.',
  },
  {
    icon: Headphones,
    title: 'Friendly Customer Support',
    desc: 'Dedicated Nagpur-based travel desk support on phone, email, and WhatsApp.',
  },
  {
    icon: HeartHandshake,
    title: 'Memorable Travel Experiences',
    desc: 'Carefully curated sightseeing highlights so you bring home lifelong holiday memories.',
  },
];

const DEMO_REVIEWS = [
  {
    name: 'Sample Traveller A. (Demo Placeholder)',
    trip: 'Kashmir Paradise Tour',
    text: 'This is a sample placeholder review demonstrating how verified customer feedback will appear once published by Bhatkanti Tours Nagpur.',
  },
  {
    name: 'Sample Traveller B. (Demo Placeholder)',
    trip: 'Pachmarhi Family Vacation',
    text: 'Sample demo testimonial slot reserved for real family holiday reviews from Nagpur travellers.',
  },
  {
    name: 'Sample Traveller C. (Demo Placeholder)',
    trip: 'Konkan Beach Holiday',
    text: 'Demo review placeholder — actual verified customer stories will replace this section as soon as they are provided.',
  },
];

export function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            onError={(e) => {
              e.currentTarget.src = '/images/fallback-kashmir.svg';
            }}
            alt="Scenic Kashmir mountains and Dal Lake at sunset"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-300 backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                Nagpur&apos;s Trusted Travel Partner
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                YOUR JOURNEY,{' '}
                <span className="bg-gradient-to-r from-gold-400 via-orange-400 to-orange-500 bg-clip-text text-transparent">
                  OUR PASSION!
                </span>
              </h1>

              <p className="font-display text-lg sm:text-2xl font-semibold text-sky-200">
                Discover Beautiful Destinations with Bhatkanti Tours Nagpur.
              </p>

              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
                From the beautiful valleys of Kashmir to the peaceful beaches of Konkan, explore unforgettable holiday experiences with us. We make your travel comfortable, memorable and hassle-free.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-orange-500/30 hover:brightness-105 hover:-translate-y-0.5 transition-all"
                >
                  Explore Tour Packages
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-sky-400/70 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-bold text-white backdrop-blur-xs hover:bg-sky-500/20 transition-all"
                >
                  Plan Your Trip
                </Link>
              </div>
            </div>

            {/* 4-Destination Visual Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {DESTINATIONS.map((dest, idx) => (
                <Link
                  key={dest.id}
                  to={`/packages?destination=${encodeURIComponent(dest.name)}`}
                  className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-navy-900 shadow-xl transition-transform hover:-translate-y-1 ${
                    idx % 2 === 1 ? 'mt-4' : ''
                  }`}
                >
                  <img
                    src={dest.image}
                    onError={(e) => {
                      e.currentTarget.src = dest.fallbackImage;
                    }}
                    alt={dest.name}
                    className="h-36 sm:h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="font-display text-sm font-bold text-white">{dest.name}</p>
                    <p className="text-[11px] text-sky-300">{dest.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT BHATKANTI TOURS NAGPUR */}
      <section id="about" className="py-16 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <span className="inline-block rounded-full bg-sky-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-sky-600 border border-sky-200">
              About Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              WELCOME TO BHATKANTI TOURS NAGPUR
            </h2>
          </div>

          <div className="mt-10 mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-sky-50/50 p-7 sm:p-10 shadow-xs space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed text-center">
            <p>
              Bhatkanti Tours Nagpur is your trusted travel partner for discovering beautiful destinations across India. We believe that every journey creates unforgettable memories. Our goal is to make holidays enjoyable, comfortable and memorable through carefully planned tour packages and personalized travel experiences.
            </p>
            <p>
              Whether you are planning a family vacation, honeymoon, group tour or weekend getaway, we help you explore your dream destinations with convenience and care.
            </p>
            <p className="font-display font-bold text-orange-600 text-lg sm:text-xl pt-1">
              Travel with us and create memories that last forever!
            </p>
          </div>

          {/* WHY CHOOSE US */}
          <div className="mt-16">
            <div className="text-center mb-10">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                Why Choose Bhatkanti Tours Nagpur?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Every holiday is planned with personal care, transparent communication, and comfort-first arrangements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-sky-300 hover:shadow-lg transition-all"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-sky-600 text-white shadow-sm group-hover:from-orange-500 group-hover:to-amber-500 transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="mt-4 font-display text-lg font-bold text-navy-900">{item.title}</h4>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section id="destinations" className="py-16 sm:py-22 bg-slate-50 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-orange-700">
                4 Signature Regions
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
                Popular Destinations
              </h2>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Explore 16 thoughtfully curated tour packages across waterfalls, Himalayan peaks, lakeside valleys, and golden Konkan beaches.
              </p>
            </div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-600 hover:text-orange-600 transition-colors"
            >
              View All 16 Packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {DESTINATIONS.map((dest) => (
              <div
                key={dest.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={dest.image}
                    onError={(e) => {
                      e.currentTarget.src = dest.fallbackImage;
                    }}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-400">
                      <MapPin className="h-3.5 w-3.5" />
                      4 Packages Available
                    </span>
                    <h3 className="font-display text-xl font-extrabold">{dest.name}</h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
                    {dest.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {dest.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dest.highlights.slice(0, 3).map((hl) => (
                      <span
                        key={hl}
                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/packages?destination=${encodeURIComponent(dest.name)}`}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white group-hover:bg-orange-500 transition-colors"
                  >
                    Explore {dest.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS (CLEARLY MARKED DEMO PLACEHOLDERS) */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-800">
              <Info className="h-3.5 w-3.5" />
              Demo Content Notice — Sample Placeholder Reviews
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
              Guest Stories &amp; Testimonials
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              The cards below are clearly marked sample demo placeholders and will be replaced with verified client reviews once provided.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DEMO_REVIEWS.map((review) => (
              <div
                key={review.name}
                className="relative rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex gap-0.5 text-gold-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-gold-400" />
                      ))}
                    </div>
                    <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      Demo Content
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 italic leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                </div>
                <div className="mt-5 border-t border-slate-200 pt-3">
                  <p className="font-display text-sm font-bold text-navy-900">{review.name}</p>
                  <p className="text-xs font-medium text-sky-600">{review.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOMEPAGE CTA */}
      <section className="py-16 bg-gradient-to-br from-navy-900 via-navy-800 to-sky-700 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-lg sm:text-xl text-sky-100 font-medium">
            Let Bhatkanti Tours plan your dream holiday!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg hover:bg-emerald-600 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg hover:brightness-105 transition-all"
            >
              Send Trip Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
