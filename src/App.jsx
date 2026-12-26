import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Mountain, BarChart3, Watch, Bell, Smartphone, ArrowDown } from 'lucide-react';
import SnowCanvas from './components/SnowCanvas.jsx';
import HeroPhone from './components/HeroPhone.jsx';
import EnergyLab from './components/EnergyLab.jsx';

function BentoCard({ className = '', children, delay = 0 }) {
  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      className={`bento-card ${className}`}
      onMouseMove={handleMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ type: 'spring', stiffness: 140, damping: 20, delay }}
    >
      {children}
    </motion.article>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('pingo-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pingo-theme', theme);
  }, [theme]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />

      <div className="nav-wrap">
        <nav className="nav">
          <a className="brand" href="#top">
            <img src="./assets/app-icon.png" alt="Pingo Logo" />
            <span>Pingo</span>
          </a>
          <div className="nav-links">
            <a href="#simulator">Energy Lab</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="./support.html">Support</a>
          </div>
          <div className="nav-actions">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="theme-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle Light or Dark theme"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
            </motion.button>
            <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} className="nav-cta" href="#pricing">
              Get Pingo · ₱99
            </motion.a>
          </div>
        </nav>
      </div>

      <header className="hero" id="top">
        <SnowCanvas />
        <div className="hero-glow" />

        <div className="container hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          >
            <div className="hero-logo-row">
              <motion.img
                src="./assets/app-icon.png"
                alt="Pingo App Icon"
                className="hero-app-logo"
                whileHover={{ scale: 1.05, rotate: -2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              />
              <div className="hero-logo-meta">
                <span className="hero-logo-name">Pingo</span>
                <div className="hero-pill">
                  <span className="dot" />
                  <span>iOS 17+ &amp; watchOS 10+ · Apple Health</span>
                </div>
              </div>
            </div>

            <h1>A step counter with a penguin to keep awake.</h1>
            <p className="hero-sub">
              Pingo counts your steps automatically in the background. Walking charges Pingo's daily energy and unlocks 12 illustrated Snow Trail landmarks. Pay once, keep forever.
            </p>

            <div className="hero-actions">
              <motion.a
                href="#pricing"
                className="btn-primary"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              >
                <span>Download on the App Store</span>
                <span className="btn-price">₱99</span>
              </motion.a>
              <motion.a
                href="#simulator"
                className="btn-ghost"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Try Energy Simulator</span>
                <ArrowDown size={16} />
              </motion.a>
            </div>

            <div className="hero-chips">
              <span className="chip">Passive Step Tracking</span>
              <span className="chip">Apple Watch + Complications</span>
              <span className="chip">No Subscriptions</span>
            </div>
          </motion.div>

          <HeroPhone />
        </div>
      </header>

      <section id="simulator">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">Interactive Demo</span>
            <h2 className="section-title">Walk to wind Pingo up.</h2>
            <p className="section-lead">
              Drag the slider or add a quick walk to see how Pingo reacts throughout the day. Energy pauses overnight during your sleep hours.
            </p>
          </motion.div>

          <EnergyLab />

          <div className="metrics-strip">
            {[
              { num: '1,000,000', label: 'Lifetime Trail Steps' },
              { num: '12', label: 'Snow Trail Landmarks' },
              { num: '4', label: 'Expressive Pingo Moods' },
              { num: '₱99', label: 'One-Time Purchase' },
            ].map((m, i) => (
              <motion.div
                key={m.label}
                className="metric-box"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', stiffness: 150, damping: 20, delay: i * 0.06 }}
              >
                <div className="metric-num">{m.num}</div>
                <div className="metric-label">{m.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="features">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">Built for Daily Movement</span>
            <h2 className="section-title">Everything you need. Zero clutter.</h2>
            <p className="section-lead">
              Designed for iPhone and Apple Watch with real Apple Health data, crisp native charts, and gentle reminders that respect your schedule.
            </p>
          </motion.div>

          <div className="bento">
            <BentoCard className="span-7">
              <div className="bento-icon">
                <Mountain size={22} />
              </div>
              <h3>The Snow Trail</h3>
              <p>
                Every lifetime step wakes up an illustrated Arctic valley. Unlock 12 landmarks across Valley, Ridge, and Summit from 2,500 up to 1,000,000 steps.
              </p>
              <div className="trail-preview">
                <img src="./assets/snow-trail.jpg" alt="The Snow Trail illustrated Arctic world" />
              </div>
              <div className="trail-chips">
                <span className="trail-chip">Snowman · 2.5k</span>
                <span className="trail-chip">Cozy Igloo · 50k</span>
                <span className="trail-chip">Arctic Lighthouse · 350k</span>
                <span className="trail-chip">Aurora Summit · 1M</span>
              </div>
            </BentoCard>

            <BentoCard className="span-5" delay={0.08}>
              <div className="bento-icon">
                <BarChart3 size={22} />
              </div>
              <h3>Real Stats &amp; Best Day</h3>
              <p>
                7-day step bars with a gold Best Day highlight, real walking distance, estimated active calories, and your current streak straight from Apple Health.
              </p>
              <div className="stats-shot-wrap">
                <img src="./assets/screens/stats-screen.jpg" alt="Pingo Stats screen showing 7-day chart and metrics" />
                <div className="stats-shot-fade" />
              </div>
            </BentoCard>

            <BentoCard delay={0.05}>
              <div className="bento-icon">
                <Watch size={22} />
              </div>
              <h3>Apple Watch &amp; Complications</h3>
              <p>
                Glance at Pingo's energy and steps right on your watch face with circular, corner, rectangular, and inline complications plus automatic iPhone sync.
              </p>
            </BentoCard>

            <BentoCard delay={0.1}>
              <div className="bento-icon">
                <Bell size={22} />
              </div>
              <h3>Smart Nudges &amp; Sleep Hours</h3>
              <p>
                Morning kick-off, low-energy nudges under 30%, and evening streak-savers. Energy drain pauses automatically while you sleep.
              </p>
            </BentoCard>

            <BentoCard delay={0.15}>
              <div className="bento-icon">
                <Smartphone size={22} />
              </div>
              <h3>Widgets &amp; Live Activity</h3>
              <p>
                Keep Pingo on your Home Screen, Lock Screen, or Dynamic Island during a quick walk without opening the app.
              </p>
            </BentoCard>
          </div>
        </div>
      </section>

      <section id="pricing">
        <div className="container">
          <motion.div
            className="pricing-card"
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          >
            <img src="./assets/app-icon.png" alt="Pingo App Icon" className="pricing-logo" />
            <div>
              <span className="section-eyebrow" style={{ color: '#F4B942' }}>
                Simple Pricing
              </span>
            </div>
            <h2 className="section-title" style={{ color: '#fff', marginBottom: 4 }}>
              Buy Pingo once. Walk forever.
            </h2>
            <div className="pricing-price">₱99</div>
            <p className="pricing-sub">One-time purchase on the App Store. No subscriptions, no accounts, no paywalls.</p>
            <div className="pricing-list">
              <span>✓ iPhone App</span>
              <span>✓ Apple Watch App + Complications</span>
              <span>✓ Home &amp; Lock Screen Widgets</span>
              <span>✓ All 12 Snow Trail Landmarks</span>
            </div>
            <motion.a
              href="#top"
              className="btn-primary"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>Available on the App Store</span>
              <span className="btn-price">iOS 17+</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      <footer>
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="./assets/app-icon.png" alt="Pingo Logo" />
            <span>© 2026 Pingo. Made for iPhone &amp; Apple Watch.</span>
          </div>
          <div className="footer-links">
            <a href="./privacy.html">Privacy Policy</a>
            <a href="./support.html">Support</a>
          </div>
        </div>
      </footer>
    </>
  );
}
