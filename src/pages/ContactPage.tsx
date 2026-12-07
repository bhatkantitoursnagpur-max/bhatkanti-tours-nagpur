import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS, TOUR_PACKAGES, buildWhatsappUrl } from '../data/catalog';

const DESTINATION_OPTIONS = [
  'Pachmarhi',
  'Himachal Pradesh',
  'Kashmir',
  'Konkan',
  'Customized Tour',
];

const TRAVEL_TYPES = [
  'Family Tour',
  'Couple Tour',
  'Honeymoon',
  'Friends Group',
  'Corporate Tour',
  'Customized Tour',
];

const BUDGET_OPTIONS = [
  'Under ₹15,000 per person',
  '₹15,000 – ₹30,000 per person',
  '₹30,000 – ₹50,000 per person',
  '₹50,000+ (Luxury / Premium)',
  'Flexible / Custom Quote',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState(searchParams.get('destination') || 'Pachmarhi');
  const [tourPackage, setTourPackage] = useState(searchParams.get('package') || '');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [budget, setBudget] = useState('Flexible / Custom Quote');
  const [travelType, setTravelType] = useState('Family Tour');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Spam trap

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceNumber: string;
    whatsappUrl: string;
    emailDelivered: boolean;
  } | null>(null);

  useEffect(() => {
    const d = searchParams.get('destination');
    const p = searchParams.get('package');
    if (d && DESTINATION_OPTIONS.includes(d)) setDestination(d);
    if (p) setTourPackage(p);
  }, [searchParams]);

  const packageOptions = useMemo(() => {
    if (destination === 'Customized Tour') {
      return ['Custom Itinerary Request'];
    }
    const matching = TOUR_PACKAGES.filter(
      (pkg) => pkg.destination.toLowerCase() === destination.toLowerCase()
    ).map((pkg) => pkg.name);
    return [...matching, 'Custom / Not Sure Yet'];
  }, [destination]);

  const copyBusinessEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    const cleanPhone = mobile.replace(/\s+/g, '').replace(/^\+91/, '').replace(/^0/, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      errs.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      errs.endDate = 'End date cannot be earlier than start date.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          mobile,
          email,
          destination,
          tourPackage: tourPackage || packageOptions[0],
          startDate,
          endDate,
          adults,
          children,
          rooms,
          budget,
          travelType,
          message,
          websiteUrl: honeypot,
          source: 'web_form',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fields) setErrors(data.fields);
        setSubmitError(data.error || 'Could not submit enquiry. Please check your details.');
        return;
      }
      setConfirmation({
        referenceNumber: data.referenceNumber,
        whatsappUrl: data.whatsappUrl,
        emailDelivered: data.emailDelivered,
      });
    } catch {
      setSubmitError('Network error while submitting. Please reach us directly on WhatsApp +91 9021463880.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Scenic Header */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-16 sm:py-20">
        <img
          src="/images/dest-himachal.jpg"
          onError={(e) => {
            e.currentTarget.src = '/images/fallback-himachal.svg';
          }}
          alt="Scenic mountain highway"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 to-navy-900/95" />
        <div className="relative mx-auto max-w-4xl px-4 text-center space-y-3">
          <span className="inline-block rounded-full bg-orange-500/20 border border-orange-400/40 px-4 py-1 text-xs font-bold uppercase tracking-widest text-gold-400">
            Bhatkanti Tours Nagpur • Custom Holiday Desk
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
            LET&apos;S PLAN YOUR DREAM HOLIDAY!
          </h1>
          <p className="text-base sm:text-lg text-sky-100">
            Tell us where you want to travel. Our team will help you plan your perfect trip.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-navy-900 p-7 text-white shadow-lg space-y-6">
              <div>
                <h2 className="font-display text-xl font-extrabold text-gold-400">
                  {BUSINESS.name}
                </h2>
                <p className="mt-1 text-sm text-sky-200">
                  Direct booking assistance for families, couples, honeymoons, and group tours.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-300">Business Email</p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="inline-flex items-center gap-2 font-semibold text-white hover:text-gold-400 break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                      {BUSINESS.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyBusinessEmail}
                      className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold hover:bg-white/20 cursor-pointer shrink-0 inline-flex items-center gap-1"
                    >
                      {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-300">WhatsApp Business</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="font-semibold text-white">{BUSINESS.whatsappNumber}</span>
                    <a
                      href={buildWhatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-600 transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-300">Business Location</p>
                  <p className="mt-1 inline-flex items-center gap-2 font-semibold text-white">
                    <MapPin className="h-4 w-4 text-orange-400 shrink-0" />
                    {BUSINESS.location}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-sky-500/15 border border-sky-400/25 p-4 text-xs text-sky-100 flex items-start gap-2.5">
                <ShieldCheck className="h-5 w-5 text-gold-400 shrink-0" />
                <p>
                  Every enquiry receives an instant reference number and is securely saved for fast follow-up by our travel desk.
                </p>
              </div>
            </div>
          </aside>

          {/* Main Enquiry Form or Confirmation */}
          <div className="lg:col-span-8">
            {confirmation ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 shadow-md text-center space-y-5 animate-fade-up">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                  Enquiry Submitted Successfully!
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto">
                  Thank you, <strong>{fullName}</strong>! Your holiday enquiry for <strong>{destination}</strong> has been received by Bhatkanti Tours Nagpur.
                </p>

                <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Enquiry Reference Number
                  </p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-navy-900">
                    {confirmation.referenceNumber}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {confirmation.emailDelivered
                      ? `Notification sent to ${BUSINESS.email}`
                      : `Enquiry stored safely in our booking database for ${BUSINESS.email}`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Follow Up on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmation(null);
                      setMessage('');
                    }}
                    className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-navy-900 hover:bg-slate-50 cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm space-y-6"
              >
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="font-display text-2xl font-extrabold text-navy-900">
                    Tour &amp; Travel Enquiry Form
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Fill in your trip preferences to get a customized itinerary and best available quote.
                  </p>
                </div>

                {/* Hidden Spam Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="websiteUrl">Leave blank</label>
                  <input
                    id="websiteUrl"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {submitError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Rahul Deshmukh"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label htmlFor="mobile" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Mobile Number (WhatsApp) *
                    </label>
                    <input
                      id="mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g., 9021463880"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    />
                    {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  {/* Select Destination */}
                  <div>
                    <label htmlFor="destination" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Select Destination *
                    </label>
                    <select
                      id="destination"
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        setTourPackage('');
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    >
                      {DESTINATION_OPTIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Select Tour Package */}
                  <div>
                    <label htmlFor="tourPackage" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Select Tour Package
                    </label>
                    <select
                      id="tourPackage"
                      value={tourPackage || packageOptions[0]}
                      onChange={(e) => setTourPackage(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    >
                      {packageOptions.map((pkgName) => (
                        <option key={pkgName} value={pkgName}>
                          {pkgName}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Travel Type */}
                  <div>
                    <label htmlFor="travelType" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Travel Type
                    </label>
                    <select
                      id="travelType"
                      value={travelType}
                      onChange={(e) => setTravelType(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    >
                      {TRAVEL_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Travel Start Date */}
                  <div>
                    <label htmlFor="startDate" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Travel Start Date
                    </label>
                    <input
                      id="startDate"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  {/* Travel End Date */}
                  <div>
                    <label htmlFor="endDate" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Travel End Date
                    </label>
                    <input
                      id="endDate"
                      type="date"
                      value={endDate}
                      min={startDate || undefined}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    />
                    {errors.endDate && <p className="mt-1 text-xs text-red-600">{errors.endDate}</p>}
                  </div>
                </div>

                {/* Travellers & Budget */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
                  <div>
                    <label htmlFor="adults" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Adults
                    </label>
                    <input
                      id="adults"
                      type="number"
                      min={1}
                      max={100}
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="children" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Children
                    </label>
                    <input
                      id="children"
                      type="number"
                      min={0}
                      max={100}
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="rooms" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Rooms
                    </label>
                    <input
                      id="rooms"
                      type="number"
                      min={1}
                      max={50}
                      value={rooms}
                      onChange={(e) => setRooms(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                      Approx. Budget
                    </label>
                    <select
                      id="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Additional Requirements */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
                    Additional Requirements / Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share pickup city (e.g., Nagpur), hotel preferences, train/flight help, or special occasions..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-lg shadow-orange-500/25 hover:brightness-105 disabled:opacity-60 transition-all cursor-pointer"
                >
                  <Send className="h-5 w-5" />
                  {submitting ? 'Submitting Enquiry...' : 'SUBMIT ENQUIRY'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
