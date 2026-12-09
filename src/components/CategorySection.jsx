import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CategorySection.css';

export default function CategorySection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      ref={ref}
      id="services-categories"
      className={`category-section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="categories-heading"
    >
      <div className="container">
        <div className="category-header">
          <div className="category-eyebrow-row">
            <span className="category-line" aria-hidden="true" />
            <span className="category-eyebrow">Our Services</span>
            <span className="category-line" aria-hidden="true" />
          </div>
          <h2 id="categories-heading">We Carry On a Wide Range of Items</h2>
          <p className="category-subtitle">
            From food items to household goods, we deliver your essentials safely across countries.
          </p>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((cat, idx) => (
            <Link
              to={`/category/${cat.slug}`}
              className={`category-card ${isVisible ? 'card-visible' : ''}`}
              style={{ transitionDelay: `${Math.min(idx * 45, 450)}ms` }}
              key={cat.slug}
            >
              <div className="category-image">
                <img
                  src={`/images/categories/${cat.image}`}
                  alt={cat.name}
                  loading="lazy"
                />
              </div>
              <h3>{cat.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
