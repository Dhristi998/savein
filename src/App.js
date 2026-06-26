import React, { useState } from 'react';
import './App.css';

// ── ICONS (inline SVG) ──
const IconEmergency = () => (
  <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
  </svg>
);
const IconCare = () => (
  <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const IconMedical = () => (
  <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M12 8v8M8 12h8"/>
  </svg>
);
const IconHome = () => (
  <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

// ── APPS SCRIPT WEB APP URL ──
const SHEET_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';

function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', city: '', plan: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, timestamp: new Date().toISOString() }),
      });
      setStatus('success');
      setForm({ name: '', phone: '', email: '', city: '', plan: '', message: '' });
    } catch {
      setStatus('error');
    }
    setLoading(false);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Your Name</label>
          <input className="form-input" name="name" value={form.name}
            onChange={handleChange} placeholder="Full name" required />
        </div>
        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input className="form-input" name="phone" value={form.phone}
            onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Email</label>
        <input className="form-input" type="email" name="email" value={form.email}
          onChange={handleChange} placeholder="your@email.com" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Parent's Area</label>
          <select className="form-select" name="city" value={form.city} onChange={handleChange} required>
            <option value="">Select area</option>
            <option>Virar West</option>
            <option>Virar East</option>
            <option>Vasai West</option>
            <option>Vasai East</option>
            <option>Nalasopara West</option>
            <option>Nalasopara East</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Interested Plan</label>
          <select className="form-select" name="plan" value={form.plan} onChange={handleChange}>
            <option value="">Select plan</option>
            <option>Basic — ₹2,999/mo</option>
            <option>Family — ₹7,999/mo</option>
            <option>Premium — ₹15,000+/mo</option>
            <option>Pay Per Visit</option>
            <option>Just exploring</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Tell us about your parent's needs</label>
        <textarea className="form-textarea" name="message" value={form.message}
          onChange={handleChange} placeholder="Any specific requirements or questions..." />
      </div>
      <button className="form-submit" type="submit" disabled={loading}>
        {loading ? 'Sending…' : 'Request a Callback'}
      </button>
      {status === 'success' && (
        <div className="form-msg success">
          Thank you — our care coordinator will call you within 24 hours.
        </div>
      )}
      {status === 'error' && (
        <div className="form-msg error">
          Something went wrong. Please call us directly at +91 98765 XXXXX.
        </div>
      )}
    </form>
  );
}

export default function App() {
  return (
    <div>
      {/* NAV */}
      <nav className="nav">
        <a href="#top" className="nav-logo">
          <span className="nav-dot" />
          SaveIn
        </a>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#how">How it works</a></li>
          <li><a href="#pricing">Plans</a></li>
          <li><a href="#contact" className="nav-cta">Get Started</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero-bg-text">S</div>
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-dot" />
          <span className="hero-eyebrow-text">Vasai – Virar's Elder Care Network</span>
        </div>
        <h1>
          One number.<br />
          Complete <em>care</em><br />
          for your parents.
        </h1>
        <p className="hero-sub">
          Professional elder support — emergency response, daily assistance, medical care — so your parents are never alone, and you're always informed.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">Talk to a Coordinator</a>
          <a href="#services" className="btn-ghost">Explore Services</a>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-num">&lt; 30</span>
            <span className="stat-label">Min response</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">24 / 7</span>
            <span className="stat-label">Helpline</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">6 +</span>
            <span className="stat-label">Areas covered</span>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          Background-verified staff
        </div>
        <div className="trust-divider" />
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          GPS-tracked field visits
        </div>
        <div className="trust-divider" />
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          Real-time family updates
        </div>
        <div className="trust-divider" />
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          Hospital & pharmacy partnerships
        </div>
        <div className="trust-divider" />
        <div className="trust-item">
          <span className="trust-icon">✓</span>
          Medically supervised care
        </div>
      </div>

      {/* SERVICES */}
      <section className="section services" id="services">
        <div className="section-eyebrow">What we do</div>
        <h2 className="section-title">Four divisions.<br />One family.</h2>
        <p className="section-sub">
          Every service is designed for the reality of parents who live alone — and children who can't always be there.
        </p>
        <div className="services-grid">
          <div className="service-card">
            <IconEmergency />
            <h3>Emergency & Response</h3>
            <p>One helpline. Ambulance coordination, hospital admission, and instant family notification — all within 30 minutes of an SOS.</p>
            <span className="service-tag">Always on</span>
          </div>
          <div className="service-card">
            <IconCare />
            <h3>ElderCare</h3>
            <p>Daily check-ins, companion visits, grocery runs, medicine pickup, and appointment escorts — dignified, consistent presence.</p>
            <span className="service-tag">Daily support</span>
          </div>
          <div className="service-card">
            <IconMedical />
            <h3>Medical Support</h3>
            <p>Nurse home visits, injection administration, dressing changes, post-surgery care, physiotherapy, and lab coordination.</p>
            <span className="service-tag">Clinical care</span>
          </div>
          <div className="service-card">
            <IconHome />
            <h3>Home Assistance</h3>
            <p>Bedridden care, mobility support, trained attendants, bathroom assistance, and housekeeping — comfort at home.</p>
            <span className="service-tag">Round-the-clock</span>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section how" id="how">
        <div className="section-eyebrow">How it works</div>
        <h2 className="section-title" style={{ color: 'var(--white)' }}>From alert to resolved<br />in minutes.</h2>
        <p className="section-sub">A real example: Mrs. Fernandes in Virar needs help.</p>
        <div className="how-steps">
          {[
            { n: '01', title: 'SOS pressed', text: 'Parent taps the emergency button on their phone or calls our helpline.' },
            { n: '02', title: 'Alert received', text: 'Our coordination center is notified within seconds, day or night.' },
            { n: '03', title: 'Coordinator calls', text: 'A care coordinator calls the parent to assess the situation immediately.' },
            { n: '04', title: 'Team dispatched', text: 'The nearest verified field worker or ambulance is assigned and deployed.' },
            { n: '05', title: 'Family notified', text: 'You receive real-time updates — whether you\'re in Mumbai or abroad.' },
          ].map(s => (
            <div className="how-step" key={s.n}>
              <div className="step-circle">{s.n}</div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="section pricing" id="pricing">
        <div className="section-eyebrow">Plans</div>
        <h2 className="section-title">Flexible care,<br />transparent pricing.</h2>
        <p className="section-sub">Choose a monthly plan or pay per visit. No lock-in, no hidden charges.</p>
        <div className="plans-grid">
          <div className="plan-card">
            <span className="plan-badge">Basic</span>
            <h3>Essential Cover</h3>
            <div className="plan-price">₹2,999</div>
            <div className="plan-period">per month</div>
            <ul className="plan-features">
              <li>24/7 helpline access</li>
              <li>Monthly welfare check-in</li>
              <li>Medicine pickup assistance</li>
              <li>Family notification system</li>
              <li>Emergency coordination</li>
            </ul>
            <button className="btn-plan btn-plan-outline" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              Get Started
            </button>
          </div>
          <div className="plan-card featured">
            <span className="plan-badge">Most chosen</span>
            <h3 style={{ color: 'var(--white)' }}>Family Plan</h3>
            <div className="plan-price">₹7,999</div>
            <div className="plan-period" style={{ color: 'var(--text-muted)' }}>per month</div>
            <ul className="plan-features">
              <li>Everything in Basic</li>
              <li>4 companion visits/month</li>
              <li>Medicine management</li>
              <li>Appointment escort</li>
              <li>Visit reports & photo updates</li>
              <li>Dedicated coordinator</li>
            </ul>
            <button className="btn-plan btn-plan-solid" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              Choose Family
            </button>
          </div>
          <div className="plan-card">
            <span className="plan-badge">Premium</span>
            <h3>Full Care</h3>
            <div className="plan-price">₹15k+</div>
            <div className="plan-period">per month</div>
            <ul className="plan-features">
              <li>Everything in Family</li>
              <li>Nurse home visits</li>
              <li>Priority response</li>
              <li>Post-surgery / recovery care</li>
              <li>Physiotherapy sessions</li>
              <li>Bedridden / attendant care</li>
            </ul>
            <button className="btn-plan btn-plan-outline" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              Talk to Us
            </button>
          </div>
        </div>
        <p style={{ marginTop: 32, fontSize: 13, color: '#8A9BAA' }}>
          Also available: Pay Per Visit — Nurse ₹500–1,500 · Attendant ₹400–1,000 · Hospital Escort ₹700–2,000
        </p>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="contact-inner">
          <div className="contact-info">
            <div className="section-eyebrow">Get in touch</div>
            <h2 className="section-title">Let's find the right support for your family.</h2>
            <p>
              Leave your details and a SaveIn care coordinator will call you within 24 hours to understand your parent's needs and recommend the right plan.
            </p>
            <div className="contact-detail">
              <div className="contact-detail-label">Helpline</div>
              <div className="contact-detail-value">+91 98765 XXXXX</div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-label">WhatsApp</div>
              <div className="contact-detail-value">+91 98765 XXXXX</div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-label">Coverage Areas</div>
              <div className="contact-detail-value">Vasai · Virar · Nalasopara</div>
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">
          <span className="nav-dot" />
          SaveIn
        </div>
        <div className="footer-copy">
          © {new Date().getFullYear()} SaveIn. Vasai–Virar, Maharashtra.
        </div>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#pricing">Plans</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
}
