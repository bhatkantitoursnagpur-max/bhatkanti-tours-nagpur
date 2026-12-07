import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/catalog';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-xs space-y-6">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="text-sm text-slate-500">
            {BUSINESS.name} &bull; {BUSINESS.location}
          </p>

          {isPrivacy ? (
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
              <p>
                Bhatkanti Tours Nagpur respects your privacy. Any personal information you submit through our website enquiry form or Bhatkanti Travel Assistant (such as your name, mobile number, email address, and travel preferences) is used solely to prepare custom tour quotes and coordinate your travel enquiries.
              </p>
              <p>
                We store submitted enquiries securely on our server and forward enquiry notifications to our official desk at <strong>{BUSINESS.email}</strong>. We do not sell or rent customer contact details to third parties.
              </p>
              <p>
                To update or request deletion of your enquiry information, please write to{' '}
                <a href={`mailto:${BUSINESS.email}`} className="text-sky-600 font-semibold underline">
                  {BUSINESS.email}
                </a>{' '}
                or contact us on WhatsApp at {BUSINESS.whatsappNumber}.
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
              <p>
                All tour packages displayed on the Bhatkanti Tours Nagpur website serve as sample travel itineraries. Actual itineraries, hotel availability, transport arrangements, meal plans, and final package pricing are confirmed only at the time of formal booking confirmation.
              </p>
              <p>
                Accommodation, transportation, and meal inclusions apply strictly after booking confirmation and receipt of applicable booking terms shared by our Nagpur travel desk.
              </p>
              <p>
                Optional activities (such as water sports at Tarkarli, Gondola tickets in Gulmarg, or adventure sports in Solang Valley) depend on weather, local union regulations, and third-party availability.
              </p>
            </div>
          )}

          <div className="pt-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-full bg-navy-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-orange-500 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
