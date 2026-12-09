import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CategorySection from '../components/CategorySection';
import BenefitsSection from '../components/BenefitsSection';
import CtaBanner from '../components/CtaBanner';
import { useDocumentTitle } from '../hooks/useScrollReveal';
import './Pages.css';

export default function ServicesPage() {
  useDocumentTitle(
    'Our Services | Small Express International Courier',
    'Explore all 12 international courier categories: pickles, sweets, powders, snacks, books, documents, gift items, dresses, household items, medicines, electronics & estables.'
  );

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <Link to="/" className="page-breadcrumb">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1>Our International Courier Services</h1>
          <p>
            Click any category below to view packing guidelines, customs notes, and instant
            shipping quotes.
          </p>
        </div>
      </section>

      <CategorySection />
      <BenefitsSection />
      <CtaBanner />
    </main>
  );
}
