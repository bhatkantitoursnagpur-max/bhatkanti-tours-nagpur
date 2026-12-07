import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS } from '../data/catalog';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashNav = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(`/#${hash}`);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? 'text-orange-500' : 'text-navy-900 hover:text-sky-600'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xs">
      {/* Top thin contact bar */}
      <div className="hidden sm:block bg-navy-900 text-sky-100 text-xs py-1.5">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <p className="font-medium tracking-wide">
            {BUSINESS.location} &bull; Holiday, Family, Couple, Honeymoon &amp; Customized Tours
          </p>
          <div className="flex items-center gap-4">
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-gold-400 transition-colors">
              {BUSINESS.email}
            </a>
            <a
              href={`tel:${BUSINESS.whatsappDigits}`}
              className="inline-flex items-center gap-1 font-semibold text-gold-400 hover:text-white transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {BUSINESS.whatsappNumber}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setMobileOpen(false)} aria-label="Bhatkanti Tours Nagpur Home">
          <BrandLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <button
            type="button"
            onClick={() => handleHashNav('about')}
            className="text-sm font-semibold text-navy-900 hover:text-sky-600 transition-colors cursor-pointer"
          >
            About Us
          </button>
          <NavLink to="/packages" className={navLinkClass}>
            Tour Packages
          </NavLink>
          <button
            type="button"
            onClick={() => handleHashNav('destinations')}
            className="text-sm font-semibold text-navy-900 hover:text-sky-600 transition-colors cursor-pointer"
          >
            Destinations
          </button>
          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-500/25 hover:brightness-105 hover:-translate-y-0.5 transition-all"
          >
            Book Now
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-navy-900 hover:bg-slate-100"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-2 text-base font-semibold text-navy-900 hover:bg-sky-50"
          >
            Home
          </NavLink>
          <button
            type="button"
            onClick={() => handleHashNav('about')}
            className="block w-full text-left rounded-lg px-3 py-2 text-base font-semibold text-navy-900 hover:bg-sky-50"
          >
            About Us
          </button>
          <NavLink
            to="/packages"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-2 text-base font-semibold text-navy-900 hover:bg-sky-50"
          >
            Tour Packages
          </NavLink>
          <button
            type="button"
            onClick={() => handleHashNav('destinations')}
            className="block w-full text-left rounded-lg px-3 py-2 text-base font-semibold text-navy-900 hover:bg-sky-50"
          >
            Destinations
          </button>
          <NavLink
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-2 text-base font-semibold text-navy-900 hover:bg-sky-50"
          >
            Contact Us
          </NavLink>
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-center text-sm font-bold text-white shadow-md"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}
