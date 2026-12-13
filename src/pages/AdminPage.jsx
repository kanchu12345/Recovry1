import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Save, Upload, ArrowLeft, CheckCircle } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function AdminPage() {
  const { content, saveContent, uploadImage } = useContent();
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (content) {
      setDraft(JSON.parse(JSON.stringify(content)));
    }
  }, [content]);

  if (!draft) {
    return <div style={{ padding: 40 }}>Loading Admin Panel...</div>;
  }

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg('');
    try {
      await saveContent(draft);
      setSavedMsg('Changes saved to CMS!');
      setTimeout(() => setSavedMsg(''), 3000);
    } catch (err) {
      alert('Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImage(file);
    setDraft({ ...draft, brand: { ...draft.brand, logoUrl: url } });
  };

  const handleHeroImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImage(file);
    setDraft({
      ...draft,
      home: { ...draft.home, hero: { ...draft.home.hero, heroImageUrl: url } }
    });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f2f9ef', padding: '32px 20px' }}>
      <div className="container" style={{ maxWidth: 960 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 28
          }}
        >
          <div>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 700,
                color: 'var(--green)',
                marginBottom: 6
              }}
            >
              <ArrowLeft size={16} /> Back to Home Page
            </Link>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800 }}>
              Rescue 24 — Admin Panel
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Edit website text, contact details, services, and upload images.
            </p>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary"
            style={{ fontSize: '0.95rem' }}
          >
            <Save size={18} />
            {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>

        {savedMsg && (
          <div
            style={{
              background: '#0b0f0c',
              color: '#4cd900',
              padding: '12px 18px',
              borderRadius: 12,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontWeight: 700
            }}
          >
            <CheckCircle size={18} /> {savedMsg}
          </div>
        )}

        {/* BRAND & IMAGES */}
        <div className="form-card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 16 }}>
            Brand, Logo & Contact Details
          </h2>
          <div className="grid-2">
            <div className="form-group">
              <label>Brand Name</label>
              <input
                value={draft.brand.name}
                onChange={(e) =>
                  setDraft({ ...draft, brand: { ...draft.brand, name: e.target.value } })
                }
              />
            </div>
            <div className="form-group">
              <label>Hotline</label>
              <input
                value={draft.brand.hotline}
                onChange={(e) =>
                  setDraft({ ...draft, brand: { ...draft.brand, hotline: e.target.value } })
                }
              />
            </div>
            <div className="form-group">
              <label>WhatsApp Number (e.g. 94777139441)</label>
              <input
                value={draft.brand.whatsapp}
                onChange={(e) =>
                  setDraft({ ...draft, brand: { ...draft.brand, whatsapp: e.target.value } })
                }
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                value={draft.brand.email}
                onChange={(e) =>
                  setDraft({ ...draft, brand: { ...draft.brand, email: e.target.value } })
                }
              />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                value={draft.brand.address}
                onChange={(e) =>
                  setDraft({ ...draft, brand: { ...draft.brand, address: e.target.value } })
                }
              />
            </div>
            <div className="form-group">
              <label>Logo Image</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img
                  src={draft.brand.logoUrl}
                  alt="Logo preview"
                  style={{ height: 42, borderRadius: 6, border: '1px solid #ddd' }}
                />
                <label className="btn-admin-pill" style={{ color: '#000', borderColor: '#ccc', cursor: 'pointer' }}>
                  <Upload size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Upload New Logo
                  <input type="file" accept="image/*" hidden onChange={handleLogoUpload} />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* HERO SECTION */}
        <div className="form-card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 16 }}>
            Home Hero Section
          </h2>
          <div className="form-group">
            <label>Live Badge Text</label>
            <input
              value={draft.home.hero.badge}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  home: { ...draft.home, hero: { ...draft.home.hero, badge: e.target.value } }
                })
              }
            />
          </div>
          <div className="form-group">
            <label>Main Headline (H1)</label>
            <input
              value={draft.home.hero.h1}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  home: { ...draft.home, hero: { ...draft.home.hero, h1: e.target.value } }
                })
              }
            />
          </div>
          <div className="form-group">
            <label>Summary Paragraph</label>
            <textarea
              rows={3}
              value={draft.home.hero.summary}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  home: { ...draft.home, hero: { ...draft.home.hero, summary: e.target.value } }
                })
              }
            />
          </div>
          <div className="form-group">
            <label>Hero Right-Side Image (optional — leave empty for animated Dispatch Hub)</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              {draft.home.hero.heroImageUrl && (
                <img
                  src={draft.home.hero.heroImageUrl}
                  alt="Hero preview"
                  style={{ height: 60, borderRadius: 8, border: '1px solid #ddd' }}
                />
              )}
              <label className="btn-admin-pill" style={{ color: '#000', borderColor: '#ccc', cursor: 'pointer' }}>
                <Upload size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Upload Hero Image
                <input type="file" accept="image/*" hidden onChange={handleHeroImageUpload} />
              </label>
              {draft.home.hero.heroImageUrl && (
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      home: { ...draft.home, hero: { ...draft.home.hero, heroImageUrl: '' } }
                    })
                  }
                  style={{ background: 'none', border: 'none', color: '#c00', cursor: 'pointer', fontWeight: 700 }}
                >
                  Reset to Dispatch Hub
                </button>
              )}
            </div>
          </div>
        </div>

        {/* SERVICES */}
        <div className="form-card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 16 }}>
            Services (6 Cards)
          </h2>
          <div className="grid-2">
            {draft.home.services.items.map((srv, idx) => (
              <div key={srv.num} style={{ border: '1px solid #e0ebe0', padding: 14, borderRadius: 12 }}>
                <div className="form-group">
                  <label>Service {srv.num} Title</label>
                  <input
                    value={srv.title}
                    onChange={(e) => {
                      const items = [...draft.home.services.items];
                      items[idx] = { ...items[idx], title: e.target.value };
                      setDraft({
                        ...draft,
                        home: { ...draft.home, services: { ...draft.home.services, items } }
                      });
                    }}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Description</label>
                  <textarea
                    rows={2}
                    value={srv.description}
                    onChange={(e) => {
                      const items = [...draft.home.services.items];
                      items[idx] = { ...items[idx], description: e.target.value };
                      setDraft({
                        ...draft,
                        home: { ...draft.home, services: { ...draft.home.services, items } }
                      });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
