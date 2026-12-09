import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MapPin, Phone, ChevronDown, Menu, X, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import './Header.css';

export default function Header({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [countriesOpen, setCountriesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileCountriesOpen, setMobileCountriesOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setCountriesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setServicesOpen(false);
        setCountriesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      {/* Top Info Bar */}
      <div className="header-top">
        <div className="container header-top-inner">
          <Link to="/" className="header-logo" aria-label="Small Express Home">
            <img
              src="/assets/logo/small-express-logo.png"
              alt="Small Express - International Courier Box & Cargo Service"
            />
          </Link>

          <div className="header-divider desktop-only" aria-hidden="true" />

          <div className="header-address desktop-only">
            <span className="header-icon-circle" aria-hidden="true">
              <MapPin size={20} strokeWidth={2.3} />
            </span>
            <div className="header-address-text">
              <span>{SITE_CONFIG.address.line1}</span>
              <span>{SITE_CONFIG.address.line2}</span>
              <span>{SITE_CONFIG.address.cityPin}</span>
            </div>
          </div>

          <div className="header-divider desktop-only" aria-hidden="true" />

          <div className="header-phones desktop-only">
            <span className="header-icon-circle" aria-hidden="true">
              <Phone size={19} strokeWidth={2.3} />
            </span>
            <div className="header-phone-list">
              {SITE_CONFIG.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="header-phone-link">
                  {p.display}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="header-nav" aria-label="Main navigation">
        <div className="container header-nav-inner">
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                About Us
              </NavLink>
            </li>

            <li
              className="nav-dropdown-wrap"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className={`nav-link nav-dropdown-btn ${
                  location.pathname.startsWith('/services') || location.pathname.startsWith('/category')
                    ? 'nav-link-active'
                    : ''
                }`}
                aria-expanded={servicesOpen}
                onClick={() => {
                  setServicesOpen((prev) => !prev);
                  setCountriesOpen(false);
                }}
              >
                Services <ChevronDown size={15} />
              </button>
              {servicesOpen && (
                <div className="nav-dropdown-menu nav-dropdown-services">
                  <div className="nav-dropdown-header">
                    <Link to="/services" className="nav-dropdown-all">
                      View All 12 Categories →
                    </Link>
                  </div>
                  <div className="nav-dropdown-grid">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/category/${cat.slug}`}
                        className="nav-dropdown-item"
                      >
                        <img src={`/images/categories/${cat.image}`} alt="" aria-hidden="true" />
                        <span>{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            <li
              className="nav-dropdown-wrap"
              onMouseEnter={() => setCountriesOpen(true)}
              onMouseLeave={() => setCountriesOpen(false)}
            >
              <button
                type="button"
                className={`nav-link nav-dropdown-btn ${
                  location.pathname.startsWith('/countries') ? 'nav-link-active' : ''
                }`}
                aria-expanded={countriesOpen}
                onClick={() => {
                  setCountriesOpen((prev) => !prev);
                  setServicesOpen(false);
                }}
              >
                Countries <ChevronDown size={15} />
              </button>
              {countriesOpen && (
                <div className="nav-dropdown-menu nav-dropdown-countries">
                  <Link to="/countries" className="nav-dropdown-all">
                    All Destinations →
                  </Link>
                  {COUNTRIES.map((country) => (
                    <Link
                      key={country.slug}
                      to={`/countries/${country.slug}`}
                      className="nav-dropdown-country-item"
                    >
                      {country.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
              >
                Contact Us
              </NavLink>
            </li>
          </ul>

          <div className="nav-actions">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp nav-cta-btn"
            >
              <MessageCircle size={17} />
              <span>WhatsApp</span>
            </a>
            <a href={`tel:${SITE_CONFIG.phones[0].tel}`} className="btn-red nav-cta-btn">
              <Phone size={16} />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />
      <aside className={`mobile-drawer ${mobileOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        <div className="mobile-drawer-head">
          <img src="/assets/logo/small-express-logo.png" alt="Small Express" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="mobile-drawer-close"
          >
            <X size={24} />
          </button>
        </div>

        <div className="mobile-drawer-body">
          <NavLink to="/" end className="mobile-nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="mobile-nav-link">
            About Us
          </NavLink>

          <div className="mobile-accordion">
            <button
              type="button"
              className="mobile-nav-link mobile-accordion-btn"
              onClick={() => setMobileServicesOpen((p) => !p)}
            >
              <span>Services (12 Categories)</span>
              <ChevronDown size={18} className={mobileServicesOpen ? 'rotated' : ''} />
            </button>
            {mobileServicesOpen && (
              <div className="mobile-accordion-list">
                <Link to="/services" className="mobile-sub-link mobile-sub-all">
                  All Service Categories
                </Link>
                {CATEGORIES.map((cat) => (
                  <Link key={cat.slug} to={`/category/${cat.slug}`} className="mobile-sub-link">
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="mobile-accordion">
            <button
              type="button"
              className="mobile-nav-link mobile-accordion-btn"
              onClick={() => setMobileCountriesOpen((p) => !p)}
            >
              <span>Countries</span>
              <ChevronDown size={18} className={mobileCountriesOpen ? 'rotated' : ''} />
            </button>
            {mobileCountriesOpen && (
              <div className="mobile-accordion-list">
                <Link to="/countries" className="mobile-sub-link mobile-sub-all">
                  All Countries
                </Link>
                {COUNTRIES.map((country) => (
                  <Link key={country.slug} to={`/countries/${country.slug}`} className="mobile-sub-link">
                    {country.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/contact" className="mobile-nav-link">
            Contact Us
          </NavLink>

          <div className="mobile-drawer-actions">
            <button
              type="button"
              className="btn-red mobile-full-btn"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry?.();
              }}
            >
              Get Quick Courier Quote
            </button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mobile-full-btn"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <a href={`tel:${SITE_CONFIG.phones[0].tel}`} className="btn-red mobile-full-btn">
              <Phone size={18} /> Call {SITE_CONFIG.phones[0].display}
            </a>
            <a href={`tel:${SITE_CONFIG.phones[1].tel}`} className="btn-red mobile-full-btn">
              <Phone size={18} /> Call {SITE_CONFIG.phones[1].display}
            </a>
          </div>

          <div className="mobile-drawer-address">
            <MapPin size={16} />
            <span>{SITE_CONFIG.address.full}</span>
          </div>
        </div>
      </aside>
    </header>
  );
}
