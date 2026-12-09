import { Link } from 'react-router-dom';
import { Plane } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import CountryFlag from './CountryFlag';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CountriesBar.css';

export default function CountriesBar() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`countries-bar-section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-label="Foreign countries we deliver to"
    >
      <div className="container">
        <div className="countries-bar-card">
          <Link to="/countries" className="countries-bar-badge">
            <Plane size={26} className="countries-bar-plane" />
            <div className="countries-bar-badge-text">
              <span>We Deliver To</span>
              <strong>Foreign Countries</strong>
            </div>
          </Link>

          <div className="countries-bar-list">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/countries/${country.slug}`}
                className="countries-bar-item"
                aria-label={`International courier to ${country.name}`}
              >
                <div className="country-flag-frame">
                  <CountryFlag code={country.code} className="country-flag-svg" />
                </div>
                <span className="country-label">{country.shortLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
