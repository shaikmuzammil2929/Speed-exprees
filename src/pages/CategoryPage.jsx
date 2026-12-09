import { useParams, Link } from 'react-router-dom';
import { useEffect, useState, useMemo } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  Phone,
  PackageCheck,
} from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { useDocumentTitle } from '../hooks/useScrollReveal';
import CtaBanner from '../components/CtaBanner';
import './Pages.css';

export default function CategoryPage({ onOpenEnquiry }) {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const fallbackTitle = (slug || '')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const displayName = category ? category.name : fallbackTitle;

  useDocumentTitle(
    `${displayName} Courier Service | Small Express`,
    category
      ? `${category.intro} Safe packing & fast international delivery from Hyderabad.`
      : `International courier service for ${displayName} by Small Express.`
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;

    async function loadProducts() {
      setLoading(true);
      try {
        const response = await fetch(`/api/products?category=${encodeURIComponent(slug || '')}`);
        const contentType = response.headers.get('content-type') || '';
        if (!response.ok || !contentType.includes('application/json')) {
          throw new Error('No JSON product API');
        }
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.products || [];
        if (active) setProducts(list);
      } catch {
        if (active) setProducts([]);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, [slug]);

  const filteredProducts = useMemo(() => {
    let items = products.filter((p) =>
      (p.name || '').toLowerCase().includes(search.toLowerCase())
    );
    if (sortBy === 'price-asc') {
      items = [...items].sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    } else if (sortBy === 'price-desc') {
      items = [...items].sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }
    return items;
  }, [products, search, sortBy]);

  if (!category) {
    return (
      <main className="page-section">
        <div className="container" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <h1>Category Not Found</h1>
          <p style={{ color: 'var(--text-body)' }}>
            We could not find the requested courier category.
          </p>
          <Link to="/services" className="btn-red" style={{ padding: '10px 22px' }}>
            <ArrowLeft size={16} /> Back to Categories
          </Link>
        </div>
      </main>
    );
  }

  const related = CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 4);
  const waMsg = `Hello Small Express, I want to enquire about shipping ${category.name} internationally. Please share rates and packing details.`;

  return (
    <main>
      <section className="page-hero">
        <div className="container cat-detail-hero-grid">
          <div>
            <Link to="/#services-categories" className="page-breadcrumb">
              <ArrowLeft size={16} /> Back to Categories
            </Link>
            <h1>{category.name} International Courier</h1>
            <p>{category.intro}</p>
            <div className="detail-cta-group">
              <button
                type="button"
                className="btn-red"
                onClick={() => onOpenEnquiry?.({ category: category.name })}
              >
                <PackageCheck size={17} /> Get Quote for {category.name}
              </button>
              <a
                href={getWhatsAppUrl(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={17} /> WhatsApp Enquiry
              </a>
              <a
                href={`tel:${SITE_CONFIG.phones[0].tel}`}
                className="btn-red"
                style={{ background: '#ffffff', color: 'var(--red)' }}
              >
                <Phone size={16} /> Call Now
              </a>
            </div>
          </div>

          <div className="cat-detail-img-card">
            <img src={`/images/categories/${category.image}`} alt={category.name} />
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container cat-info-grid">
          <div className="info-card">
            <h2>Packing &amp; Handling for {category.name}</h2>
            <ul className="info-list">
              {category.packingInfo.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <h3 style={{ marginTop: '22px' }}>Commonly Shipped Items</h3>
            <div className="pill-tags">
              {category.popularItems.map((item) => (
                <span key={item} className="pill-tag">
                  {item}
                </span>
              ))}
            </div>

            <div className="restriction-box" role="note">
              <AlertTriangle size={20} />
              <div>
                <strong>Customs &amp; Carrier Advisory:</strong> {category.restrictionNote}
              </div>
            </div>
          </div>

          <div className="info-card">
            <h3>Supported Destinations</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-body)', marginTop: 0 }}>
              We ship {category.name.toLowerCase()} from Hyderabad with free home pickup to:
            </p>
            <div className="pill-tags" style={{ marginBottom: '18px' }}>
              {COUNTRIES.map((country) => (
                <Link
                  key={country.slug}
                  to={`/countries/${country.slug}`}
                  className="pill-tag"
                  style={{ textDecoration: 'none' }}
                >
                  {country.name}
                </Link>
              ))}
            </div>

            <h3>Need Rate &amp; Weight Guidance?</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-body)', marginTop: 0 }}>
              Call our Begumpet desk or send your item list on WhatsApp for exact per-kg slab
              pricing.
            </p>
            <div className="detail-cta-group">
              <a
                href={getWhatsAppUrl(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={17} /> Chat on WhatsApp
              </a>
              <a href={`tel:${SITE_CONFIG.phones[0].tel}`} className="btn-red">
                <Phone size={16} /> {SITE_CONFIG.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Backend Products Section (when /api/products is connected) */}
      {(loading || products.length > 0) && (
        <section className="page-section page-section-tint">
          <div className="container">
            <h2 style={{ marginTop: 0, color: 'var(--navy-text)' }}>
              {category.name} Catalog
            </h2>
            {loading ? (
              <p>Loading items...</p>
            ) : (
              <>
                <div className="products-toolbar">
                  <input
                    type="search"
                    className="products-search"
                    placeholder={`Search in ${category.name}...`}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <select
                    className="products-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>

                {filteredProducts.length === 0 ? (
                  <p>No matching products found in {category.name}.</p>
                ) : (
                  <div className="product-grid">
                    {filteredProducts.map((product) => (
                      <article key={product.id || product._id} className="product-card">
                        <img src={product.image} alt={product.name} loading="lazy" />
                        <h3>{product.name}</h3>
                        {product.price && <p className="product-price">{product.price}</p>}
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}

      {/* Related Categories */}
      <section className="page-section page-section-tint">
        <div className="container">
          <h2 style={{ margin: '0 0 18px', color: 'var(--navy-text)', textAlign: 'center' }}>
            Explore Other Courier Categories
          </h2>
          <div className="category-grid">
            {related.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="category-card card-visible"
              >
                <div className="category-image">
                  <img src={`/images/categories/${cat.image}`} alt={cat.name} loading="lazy" />
                </div>
                <h3>{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
