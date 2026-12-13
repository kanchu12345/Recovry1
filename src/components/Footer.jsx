import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowUp } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function Footer() {
  const { content } = useContent();
  if (!content) return null;
  const { brand, home } = content;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src={brand.logoUrl}
              alt={brand.name}
              style={{
                height: 52,
                background: '#fff',
                padding: '4px 8px',
                borderRadius: 10,
                marginBottom: 14
              }}
            />
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.92rem' }}>
              {brand.tagline}. {brand.subTagline} — 24/7 vehicle recovery, car carrier, and
              roadside assistance across Sri Lanka.
            </p>
          </div>

          <div>
            <h4>Pages</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/why-us">Why Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/coverage">Coverage</Link></li>
              <li><Link to="/reviews">Reviews</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/admin">Admin Panel</Link></li>
            </ul>
          </div>

          <div>
            <h4>Our Services</h4>
            <ul>
              {home.services.items.slice(0, 5).map((s) => (
                <li key={s.num}>
                  <Link to="/services">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={15} color="#4cd900" />
                <a href={`tel:${brand.hotlineRaw}`}>{brand.hotline}</a>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Mail size={15} color="#4cd900" />
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <MapPin size={15} color="#4cd900" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{brand.address}</span>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Clock size={15} color="#4cd900" />
                <span>{brand.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{brand.copyright}</span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{ color: '#4cd900', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
