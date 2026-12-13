import React, { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Truck,
  ShieldCheck,
  Cpu,
  Award,
  MapPin,
  CreditCard,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Star,
  Navigation,
  Clock
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useContent } from '../context/ContentContext';

const WHY_ICONS = [Award, ShieldCheck, Cpu, Truck, MapPin, CreditCard];

export default function HomePage() {
  const { content } = useContent();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'Vehicle Transportation / Car Carrier',
    message: ''
  });

  useEffect(() => {
    if (!content?.home?.hero?.rotatingPhrases?.length) return;
    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % content.home.hero.rotatingPhrases.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [content]);

  if (!content) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0f0c', color: '#4cd900', fontWeight: 700 }}>
        Loading Rescue 24...
      </div>
    );
  }

  const { brand, home } = content;
  const { hero, whyUs, services, howItWorks, callout, coverage, reviews, faq } = home;

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = `Hi ${brand.name},%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AService: ${encodeURIComponent(form.service)}%0ALocation / Details: ${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/${brand.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <div id="top">
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="live-pill">
              <span className="live-dot" />
              {hero.badge}
            </div>
            <h1>{hero.h1}</h1>
            <div className="hero-rotating">
              <span className="phrase">
                {hero.rotatingPhrases[phraseIdx] || 'Broken down?'}
              </span>
              <span className="accent">{hero.leadAccent}</span>
            </div>
            <p className="hero-summary">{hero.summary}</p>

            <div className="hero-ctas">
              <a href={`tel:${brand.hotlineRaw}`} className="btn-primary">
                <Phone size={18} />
                {hero.primaryCtaText} ({brand.hotline})
              </a>
              <a
                href={`https://wa.me/${brand.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={18} />
                {hero.secondaryCtaText}
              </a>
            </div>

            <div className="hero-stats">
              {hero.stats.map((st, idx) => (
                <div key={idx}>
                  <div className="stat-value">{st.value}</div>
                  <div className="stat-label">{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="dispatch-card">
            {hero.heroImageUrl ? (
              <img
                src={hero.heroImageUrl}
                alt="Rescue 24 Dispatch"
                style={{ width: '100%', borderRadius: 16, objectFit: 'cover', maxHeight: 340 }}
              />
            ) : (
              <div className="dispatch-map-box">
                <div className="dispatch-hub">
                  <Navigation size={16} color="#4cd900" />
                  <span>{brand.name} DISPATCH HUB · COLOMBO 07</span>
                </div>

                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <Truck size={58} color="#4cd900" strokeWidth={1.6} />
                  <div style={{ fontWeight: 800, marginTop: 8, fontSize: '1.05rem' }}>
                    {brand.subTagline}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>
                    135+ Qualified Technicians · Island-wide
                  </div>
                </div>

                <div className="dispatch-status-list">
                  <div className="dispatch-status-item">
                    <span className="live-dot" />
                    <span>Breakdown reported: Nearest carrier dispatched</span>
                  </div>
                  <div className="dispatch-status-item">
                    <Clock size={15} color="#4cd900" />
                    <span>Live 24/7: No waiting time · Doorstep service</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MARQUEE */}
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...hero.marqueeItems, ...hero.marqueeItems].map((item, i) => (
              <span key={i}>✦ {item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section" id="why">
        <div className="container">
          <div className="eyebrow">{whyUs.eyebrow}</div>
          <h2 className="section-heading">{whyUs.heading}</h2>
          <p className="section-sub">{whyUs.subheading}</p>

          <div className="grid-3">
            {whyUs.items.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div className="card" key={idx}>
                  <div className="icon-badge">
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, marginBottom: 8 }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section-dark" id="services">
        <div className="container">
          <div className="eyebrow">{services.eyebrow}</div>
          <h2 className="section-heading">{services.heading}</h2>
          <p className="section-sub">{services.subheading}</p>

          <div className="grid-2">
            {services.items.map((s) => (
              <div className="service-card" key={s.num}>
                <span className="service-num">{s.num}</span>
                <div>
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 800, marginBottom: 10 }}>
                    {s.title}
                  </h3>
                  <p style={{ color: 'rgba(244,247,244,0.75)', fontSize: '0.94rem' }}>
                    {s.description}
                  </p>
                </div>
                <a
                  href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(s.whatsappMsg)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="service-cta"
                >
                  {s.ctaText} <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" id="how">
        <div className="container">
          <div className="eyebrow">{howItWorks.eyebrow}</div>
          <h2 className="section-heading">{howItWorks.heading}</h2>

          <div className="grid-3" style={{ marginTop: 32 }}>
            {howItWorks.steps.map((st) => (
              <div className="card" key={st.step}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: 'var(--green-bright)',
                    color: '#061104',
                    fontWeight: 800,
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: 14,
                    fontSize: '1.1rem'
                  }}
                >
                  {st.step}
                </div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, marginBottom: 8 }}>
                  {st.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALLOUT BAND */}
      <div className="callband">
        <div className="container callband-inner">
          <span>{callout.left}</span>
          <a href={`tel:${brand.hotlineRaw}`} className="callband-phone">
            {brand.hotline}
          </a>
          <span>{callout.right}</span>
        </div>
      </div>

      {/* COVERAGE */}
      <section className="section section-tint" id="coverage">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <div className="eyebrow">{coverage.eyebrow}</div>
            <h2 className="section-heading">{coverage.heading}</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
              {coverage.description}
            </p>
            <div className="city-pills">
              {coverage.cities.map((city, i) => (
                <span className="city-pill" key={i}>
                  {city}
                </span>
              ))}
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center', background: '#0b0f0c', color: '#fff' }}>
            <MapPin size={48} color="#4cd900" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontWeight: 800, marginBottom: 6 }}>Colombo 07 HQ & Island-wide</h3>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.92rem' }}>
              {brand.address}
            </p>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section" id="reviews">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
            <div>
              <div className="eyebrow">{reviews.eyebrow}</div>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>{reviews.heading}</h2>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className="card"
                style={{ padding: '10px 14px', cursor: 'pointer' }}
                onClick={() => setReviewIdx((p) => (p - 1 + reviews.items.length) % reviews.items.length)}
                aria-label="Previous review"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="card"
                style={{ padding: '10px 14px', cursor: 'pointer' }}
                onClick={() => setReviewIdx((p) => (p + 1) % reviews.items.length)}
                aria-label="Next review"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid-3">
            {reviews.items.map((rev, i) => (
              <div
                className="card"
                key={i}
                style={{
                  borderColor: i === reviewIdx ? 'var(--green)' : 'var(--border-light)',
                  boxShadow: i === reviewIdx ? '0 12px 28px rgba(56, 176, 0, 0.12)' : undefined
                }}
              >
                <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
                  {Array.from({ length: rev.rating }).map((_, s) => (
                    <Star key={s} size={16} fill="#4cd900" color="#4cd900" />
                  ))}
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', marginBottom: 16 }}>
                  "{rev.text}"
                </p>
                <div style={{ fontWeight: 800 }}>{rev.name}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{rev.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-tint" id="faq">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="eyebrow">{faq.eyebrow}</div>
          <h2 className="section-heading">{faq.heading}</h2>

          <div style={{ marginTop: 28 }}>
            {faq.items.map((item, idx) => (
              <div className="faq-item" key={idx}>
                <button
                  className="faq-btn"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  {openFaq === idx ? <Minus size={18} color="#38b000" /> : <Plus size={18} />}
                </button>
                {openFaq === idx && <div className="faq-body">{item.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <div className="eyebrow">07 · Contact</div>
            <h2 className="section-heading">We've got you covered 24/7.</h2>
            <p className="section-sub">
              Need immediate vehicle recovery, a car carrier, or hybrid battery support? Call our
              24/7 hotline or send your location via WhatsApp.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="card" style={{ padding: 18 }}>
                <strong>24/7 Hotline:</strong>{' '}
                <a href={`tel:${brand.hotlineRaw}`} style={{ color: 'var(--green)', fontWeight: 800 }}>
                  {brand.hotline}
                </a>
              </div>
              <div className="card" style={{ padding: 18 }}>
                <strong>Email:</strong> {brand.email}
              </div>
              <div className="card" style={{ padding: 18 }}>
                <strong>Address:</strong> {brand.address}
              </div>
            </div>
          </div>

          <form className="form-card" onSubmit={handleWhatsAppSubmit}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 6 }}>
              Send a message
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 20 }}>
              Opens WhatsApp with your breakdown details ready to send.
            </p>

            <div className="form-group">
              <label>Your name</label>
              <input
                type="text"
                required
                placeholder="e.g. Kasun Perera"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Phone number</label>
              <input
                type="tel"
                required
                placeholder="e.g. 077 123 4567"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Service needed</label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              >
                {services.items.map((s) => (
                  <option key={s.num} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="General Enquiry">General Enquiry</option>
              </select>
            </div>

            <div className="form-group">
              <label>Location / message</label>
              <textarea
                rows={3}
                required
                placeholder="Share your current location and vehicle issue..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-whatsapp" style={{ width: '100%', justifyContent: 'center', border: 'none', cursor: 'pointer' }}>
              <MessageCircle size={18} />
              Send via WhatsApp
            </button>
          </form>
        </div>
      </section>

      <Footer />

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${brand.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="floating-wa"
      >
        <MessageCircle size={20} />
        Chat on WhatsApp
      </a>
    </div>
  );
}
