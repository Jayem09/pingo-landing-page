import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Zap, Watch } from 'lucide-react';

const SCREENS = [
  { id: 'home', label: 'Home Screen' },
  { id: 'stats', label: 'Stats & Charts' },
];

export default function HeroPhone() {
  const [activeTab, setActiveTab] = useState('home');
  const [isBlinking, setIsBlinking] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 20 });

  const rotateY = useTransform(smoothX, [-1, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [-1, 1], [10, -10]);
  const glareBg = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(circle at ${50 + x * 35}% ${30 + y * 35}%, rgba(255,255,255,0.28), transparent 58%)`
  );

  useEffect(() => {
    const id = setInterval(() => {
      if (activeTab !== 'home') return;
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 170);
    }, 4300);
    return () => clearInterval(id);
  }, [activeTab]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(Math.max(-1, Math.min(1, dx)));
    mouseY.set(Math.max(-1, Math.min(1, dy)));
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      className="phone-stage"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.12 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div className="phone-tilt" style={{ rotateX, rotateY }}>
        <motion.div
          className="float-badge b1"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="b-icon">
            <Zap size={17} />
          </div>
          <div>
            +1% Energy
            <small>Every 10 steps walked</small>
          </div>
        </motion.div>

        <motion.div
          className="float-badge b2"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="b-icon">
            <Watch size={17} />
          </div>
          <div>
            Apple Watch
            <small>Complications + sync</small>
          </div>
        </motion.div>

        <div className="iphone-frame">
          <div className="iphone-screen">
            <AnimatePresence mode="wait">
              {activeTab === 'home' ? (
                <motion.div
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <img src="./assets/screens/home-screen.jpg" alt="Pingo Home Screen on iPhone" />
                  <img
                    src="./assets/screens/home-blink.jpg"
                    alt="Pingo blinking on iPhone"
                    style={{ opacity: isBlinking ? 1 : 0, transition: 'opacity 60ms linear' }}
                  />
                </motion.div>
              ) : (
                <motion.img
                  key="stats"
                  src="./assets/screens/stats-screen.jpg"
                  alt="Pingo Stats Screen on iPhone"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                />
              )}
            </AnimatePresence>
            <motion.div className="iphone-glare" style={{ background: glareBg }} />
          </div>
        </div>
      </motion.div>

      <div className="screen-switcher" role="tablist" aria-label="App screenshots">
        {SCREENS.map((s) => (
          <button
            key={s.id}
            role="tab"
            className={`screen-tab ${activeTab === s.id ? 'active' : ''}`}
            onClick={() => setActiveTab(s.id)}
          >
            {activeTab === s.id && (
              <motion.span
                layoutId="activeScreenPill"
                className="screen-tab-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              />
            )}
            {s.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
