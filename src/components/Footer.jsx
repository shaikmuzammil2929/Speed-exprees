import { Link } from 'react-router-dom';
import { Facebook, Youtube, Instagram, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import CarrierLogo from './CarrierLogo';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link">
            <img
              src="/assets/logo/small-express-logo.png"
              alt="Small Express - International Courier Box & Cargo Service"
              className="footer-logo"
              loading="lazy"
            />
          </Link>
          <p className="footer-address">{SITE_CONFIG.address.full}</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/countries">Countries</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Our Services</h4>
          <ul className="footer-services-list">
            <li>
              <Link to="/services" className="footer-service-link">
                <CarrierLogo carrier="dhl" />
                <span>DHL Service</span>
              </Link>
            </li>
            <li>
              <Link to="/services" className="footer-service-link">
                <CarrierLogo carrier="fedex" />
                <span>FedEx Service</span>
              </Link>
            </li>
            <li>
              <Link to="/services" className="footer-service-link">
                <CarrierLogo carrier="ups" />
                <span>UPS Service</span>
              </Link>
            </li>
            <li>
              <Link to="/services" className="footer-service-link">
                <CarrierLogo carrier="dpd" />
                <span>DPD Service</span>
              </Link>
            </li>
            <li>
              <Link to="/services" className="footer-service-link">
                <CarrierLogo carrier="aramex" />
                <span>Aramex Service</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-col footer-social-col">
          <h4>Follow Us</h4>
          <div className="footer-socials">
            <a
              href={SITE_CONFIG.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Small Express on Facebook"
              className="social-btn social-fb"
            >
              <Facebook size={18} />
            </a>
            <a
              href={SITE_CONFIG.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Small Express on YouTube"
              className="social-btn social-yt"
            >
              <Youtube size={18} />
            </a>
            <a
              href={SITE_CONFIG.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Small Express on Instagram"
              className="social-btn social-ig"
            >
              <Instagram size={18} />
            </a>
            <a
              href={SITE_CONFIG.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Small Express on LinkedIn"
              className="social-btn social-li"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span className="footer-bottom-line" aria-hidden="true" />
          <p>© {year} Small Express. All Rights Reserved.</p>
          <span className="footer-bottom-line" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}
