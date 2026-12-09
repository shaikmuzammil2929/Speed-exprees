import { Truck, ShieldCheck, Gauge } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './BenefitsSection.css';

const BENEFITS = [
  {
    icon: Truck,
    title: 'Home Pickup Free',
    desc: 'We collect your items from your home at no extra cost.',
  },
  {
    icon: ShieldCheck,
    title: 'Lowest Cost Service',
    desc: 'Competitive rates for international delivery.',
  },
  {
    icon: Gauge,
    title: 'Speed & Safe Delivery',
    desc: 'Fast transit with secure handling and tracking.',
  },
];

export default function BenefitsSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`benefits-section reveal ${isVisible ? 'is-visible' : ''}`}
      aria-label="Why choose Small Express"
    >
      <div className="container benefits-grid">
        {BENEFITS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="benefit-item">
              <div className="benefit-icon-wrap" aria-hidden="true">
                <Icon size={36} strokeWidth={2} />
              </div>
              <div className="benefit-text">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
