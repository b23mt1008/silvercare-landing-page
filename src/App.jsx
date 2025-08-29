import React, { useState } from 'react';
import styles from './App.module.css';
import {
  FaUsers,
  FaPlane,
  FaStethoscope,
  FaCheckCircle
} from 'react-icons/fa';

export default function App() {
  const [lead, setLead] = useState({ name: '', email: '', phone: '' });

  const handleChange = e => {
    const { name, value } = e.target;
    setLead(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert('Thanks for signing up! We will contact you soon.');
    setLead({ name: '', email: '', phone: '' });
  };

  return (
    <div className={styles.app}>

      {/* Navbar */}
      <header className={styles.navbar}>
        <div className={styles.logoSection}>
          <img src="/logo.svg" alt="SilverCare Logo" className={styles.logo} />
          <span className={styles.brand}>SilverCare</span>
        </div>
        <nav className={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="#plans">Plans</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#faq">FAQ</a>
        </nav>
        <button className={styles.subscribeBtn}>Subscribe</button>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Caring for Seniors,<br />Powered by AI &amp; Compassion
          </h1>
          <p className={styles.heroSubtitle}>
            Comprehensive care starting at just ₹4,999/month
          </p>
          <button className={styles.heroBtn}>Watch Demo</button>
        </div>
      </section>

      {/* Why SilverCare Section */}
      <section id="features" className={styles.whySection}>
        <h2 className={styles.whyTitle}>Why SilverCare?</h2>
        <p className={styles.whySubtitle}>
          India’s seniors are growing rapidly: 103M today → 347M by 2050. Lack of trustworthy, affordable,
          holistic care. Families struggle balancing work, distance, and senior well-being.
        </p>
        <div className={styles.cardGrid}>
          <div className={styles.card}>
            <FaUsers className={styles.cardIcon} />
            <h3 className={styles.cardTitle}>Family Stress</h3>
            <p className={styles.cardText}>Balancing work and caregiving is tough.</p>
          </div>
          <div className={styles.card}>
            <FaPlane className={styles.cardIcon} />
            <h3 className={styles.cardTitle}>Distance</h3>
            <p className={styles.cardText}>Families are often far from their loved ones.</p>
          </div>
          <div className={styles.card}>
            <FaStethoscope className={styles.cardIcon} />
            <h3 className={styles.cardTitle}>Medical Needs</h3>
            <p className={styles.cardText}>Seniors need comprehensive medical support.</p>
          </div>
        </div>
      </section>

      {/* Subscription Highlights */}
      <section className={styles.highlights}>
        <h2 className={styles.sectionTitle}>One Subscription. Total Care.</h2>
        <div className={styles.checkGrid}>
          {[
            'Daily AI Check-ins',
            'Medication Reminders',
            'Nurse/Physio/Doctor Visits',
            '24/7 SOS Support',
            'Family Dashboard',
            'AI Companion for Seniors'
          ].map((item, index) => (
            <div key={index} className={styles.checkItem}>
              <FaCheckCircle className={styles.checkIcon} />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <button className={styles.actionBtn}>See SilverCare in Action</button>
      </section>

      {/* Subscription Plan */}
      <section id="plans" className={styles.plans}>
        <h2 className={styles.sectionTitle}>Our Subscription Plan</h2>
        <div className={styles.planCard}>
          <h3 className={styles.planName}>SilverCare Plan</h3>
          <p className={styles.planPrice}>
            ₹4,999<span>/month</span>
          </p>
          <ul className={styles.planFeatures}>
            {['Home visits', 'AI monitoring', 'Emergency readiness', 'Reports'].map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
          <button className={styles.subscribeNow}>Subscribe Now</button>
          <p className={styles.planNote}>
            Add-ons available: extra nurse visits, therapy, device rentals.
          </p>
        </div>
      </section>

      {/* Testimonials & Trusted Section */}
      <section id="testimonials" className={styles.testimonials}>
        <h2 className={styles.sectionTitle}>Trusted by Families</h2>
        <div className={styles.testGrid}>
          <div className={styles.testimonialCard}>
            <p className={styles.testQuote}>
              “SilverCare gave us peace of mind knowing my father is monitored daily.”
            </p>
            <p className={styles.testAuthor}>— Priya Sharma</p>
            <div className={styles.testStars}>★★★★★</div>
          </div>
          <div className={styles.partnerCard}>
            <img src="/partner-logo.png" alt="Partner Logo" className={styles.partnerLogo} />
          </div>
        </div>
      </section>

      {/* Final CTA + Lead Capture Form */}
      <section className={styles.finalCta}>
        <h2 className={styles.finalTitle}>Give Your Loved Ones the Care They Deserve</h2>
        <div className={styles.finalBtns}>
          <button className={styles.primaryBtn}>Start Care Today – ₹4,999/month</button>
          <button className={styles.secondaryBtn}>Talk to a Care Advisor</button>
        </div>
        <form onSubmit={handleSubmit} className={styles.leadForm}>
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            value={lead.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={lead.email}
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            type="tel"
            placeholder="Mobile Number"
            value={lead.phone}
            onChange={handleChange}
            required
          />
          <button type="submit" className={styles.formBtn}>Notify Me</button>
        </form>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <nav className={styles.footerNav}>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <div className={styles.footerSocial}>
          <a href="#"><img src="/twitter.svg" alt="Twitter" /></a>
          <a href="#"><img src="/instagram.svg" alt="Instagram" /></a>
          <a href="#"><img src="/facebook.svg" alt="Facebook" /></a>
        </div>
        <p className={styles.footerCopyright}>
          © 2025 SilverCare. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
