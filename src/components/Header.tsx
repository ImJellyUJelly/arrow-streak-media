import { useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import ioaLogo from '@/assets/IOA_media-Logo-Kleur.png';
import { services } from '@/lib/services';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Albums', path: '/albums' },
  { label: 'Calendar', path: '/calendar' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const Header = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesId = useId();
  const servicesToggle = useRef<HTMLButtonElement>(null);
  const inServices = /^\/services(?:\/|$)/.test(location.pathname);
  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-secondary">
      {/* Diagonal green accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent opacity-10" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }} />
      
      <div className="container mx-auto px-4 py-3 flex items-center justify-between relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group" onClick={closeMenus}>
          <div className="relative">
            <img src={ioaLogo} alt="IOA Media logo" className="w-10 h-10 object-contain" />
          </div>
          <div>
            <div className="font-heading font-black text-lg uppercase tracking-wider text-secondary-foreground leading-none">Inside Out</div>
            <div className="font-heading font-bold text-xs uppercase tracking-widest text-accent leading-none mt-0.5">Archery Media</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          <div
            className="relative flex items-center"
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setServicesOpen(true); }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) setServicesOpen(false);
            }}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false); }}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && servicesOpen) {
                event.stopPropagation();
                setServicesOpen(false);
                servicesToggle.current?.focus();
              }
            }}
          >
            <Link to="/services/" onClick={closeMenus} className={`py-2 pl-4 font-heading text-sm font-bold uppercase tracking-wider ${inServices ? 'text-accent' : 'text-secondary-foreground/80 hover:text-secondary-foreground'}`}>
              Services
            </Link>
            <button
              ref={servicesToggle}
              type="button"
              aria-label="Service options"
              aria-expanded={servicesOpen}
              aria-controls={servicesId}
              onClick={() => setServicesOpen(!servicesOpen)}
              className="grid min-h-11 w-9 place-items-center text-secondary-foreground hover:text-accent"
            >
              <ChevronDown className={`h-4 w-4 motion-safe:transition-transform ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            <ul id={servicesId} hidden={!servicesOpen} className="absolute left-0 top-full w-64 border-t-2 border-accent bg-secondary py-1 shadow-xl">
              {services.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} onClick={closeMenus} className="block px-4 py-3 text-sm text-secondary-foreground hover:bg-white/10 hover:text-accent focus-visible:bg-white/10">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={closeMenus}
              className={`px-4 py-2 font-heading font-bold text-sm uppercase tracking-wider transition-colors duration-200 ${
                location.pathname === item.path
                  ? 'text-accent'
                  : 'text-secondary-foreground/70 hover:text-secondary-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} className="lg:hidden text-secondary-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav aria-label="Mobile navigation" className="lg:hidden bg-secondary border-t border-primary/20 px-4 py-4 flex flex-col gap-1">
          <Link to="/services/" onClick={closeMenus} className={`px-4 py-3 font-heading font-bold uppercase tracking-wider ${inServices ? 'text-accent' : 'text-secondary-foreground'}`}>Services</Link>
          <ul className="ml-4 border-l border-secondary-foreground/25">
            {services.map(({ label, path }) => (
              <li key={path}>
                <Link to={path} onClick={closeMenus} className="block px-4 py-3 text-sm text-secondary-foreground/85 hover:text-accent">{label}</Link>
              </li>
            ))}
          </ul>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={closeMenus}
              className={`px-4 py-3 font-heading font-bold text-sm uppercase tracking-wider transition-colors ${
                location.pathname === item.path
                  ? 'text-accent bg-primary/10'
                  : 'text-secondary-foreground/70 hover:text-secondary-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
