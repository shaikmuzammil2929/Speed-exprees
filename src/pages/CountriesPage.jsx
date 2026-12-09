import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import CountryFlag from '../components/CountryFlag';
import CtaBanner from '../components/CtaBanner';
import { useDocumentTitle } from '../hooks/useScrollReveal';
import './Pages.css';

export default function CountriesPage() {
  useDocumentTitle(
    'International Destinations | Small Express Courier',
    'International courier and cargo delivery from Hyderabad to USA, UK, Canada, Germany, New Zealand and Australia.'
  );

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <Link to="/" className="page-breadcrumb">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1>Countries We Deliver To</h1>
          <p>
            Select a destination country to view transit timelines, customs tips, and direct
            courier enquiry options.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container countries-grid-page">
          {COUNTRIES.map((country) => (
            <Link key={country.slug} to={`/countries/${country.slug}`} className="country-page-card">
              <div className="country-page-card-head">
                <div className="country-page-flag">
                  <CountryFlag code={country.code} />
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: '20px' }}>{country.name}</h2>
                  <span style={{ fontSize: '12.5px', color: 'var(--royal-blue)', fontWeight: 600 }}>
                    {country.transitTime}
                  </span>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-body)' }}>
                {country.description}
              </p>
              <span
                style={{
                  marginTop: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontWeight: 700,
                  fontSize: '14px',
                  color: 'var(--red)',
                }}
              >
                View {country.name} Courier Details <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
