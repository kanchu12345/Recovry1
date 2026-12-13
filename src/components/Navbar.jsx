import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Shield } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function Navbar({ solid = false }) {
  const { content } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  if (!content) return null;
  const { brand } = content;

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Why Us', to: '/why-us' },
    { label: 'Services', to: '/services' },
    { label: 'Coverage', to: '/coverage' },
    { label: 'Reviews', to: '/reviews' },
    { label: 'Contact', to: '/contact' }
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${solid ? 'solid' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="nav-logo">
          <img src={brand.logoUrl} alt={brand.name} />
        </Link>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={location.pathname === item.to ? 'active' : ''}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <Link to="/admin" className="btn-admin-pill" title="Admin Panel">
            <Shield size={13} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            Admin
          </Link>
          <a href={`tel:${brand.hotlineRaw}`} className="btn-hotline">
            <Phone size={16} />
            {brand.hotline}
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
