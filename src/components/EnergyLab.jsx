import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CIRC = 590.6;

function getMoodState(energy) {
  if (energy >= 80) {
    return {
      key: 'wound-up',
      label: 'Wound Up',
      img: './assets/pingo-wound-up.png',
      color: '#F4B942',
      quote: '"Full golden charge! You are crushing the Snow Trail today."',
    };
  }
  if (energy >= 45) {
    return {
      key: 'cruising',
      label: 'Cruising',
      img: './assets/pingo-cruising.png',
      color: '#2FA8C8',
      quote: '"Steady waddle! Keep those flippers moving."',
    };
  }
  if (energy >= 15) {
    return {
      key: 'sleepy',
      label: 'Sleepy',
      img: './assets/pingo-sleepy.png',
      color: '#F2994A',
      quote: '"Yawn... a quick 250-step walk would perk me right up."',
    };
  }
  return {
    key: 'flopped',
    label: 'Flopped',
    img: './assets/pingo-flopped.png',
    color: '#F26D5B',
    quote: '"Belly down on the ice. Stand up and wind my key!"',
  };
}

export default function EnergyLab() {
  const [steps, setSteps] = useState(700);
  const energy = Math.round(steps / 10);
  const mood = getMoodState(energy);
  const dashOffset = CIRC * (1 - energy / 100);

  const nudge = (delta) => setSteps((s) => Math.max(0, Math.min(1000, s + delta)));

  return (
    <motion.div
      className="lab-card"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div className="lab-stage">
        <div className="lab-ring-wrap">
          <svg width="210" height="210" viewBox="0 0 210 210">
            <circle cx="105" cy="105" r="94" stroke="rgba(255,255,255,0.14)" strokeWidth="10" fill="none" />
            <motion.circle
              cx="105"
              cy="105"
              r="94"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={CIRC}
              animate={{ strokeDashoffset: dashOffset, stroke: mood.color }}
              transition={{ type: 'spring', stiffness: 140, damping: 22 }}
            />
          </svg>
          <AnimatePresence mode="wait">
            <motion.img
              key={mood.key}
              className="lab-mascot"
              src={mood.img}
              alt={mood.label}
              initial={{ opacity: 0, scale: 0.86, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            />
          </AnimatePresence>
        </div>

        <div className="lab-mood-badge">
          {mood.label} · {energy}%
        </div>
        <div className="lab-quote">{mood.quote}</div>
      </div>

      <div className="lab-controls">
        <h3>Live Energy Simulator</h3>
        <p>
          Every 10 steps adds +1% energy (capped at 100%). Sitting still during Active Hours gently drains 15% every 30 minutes so you remember to stretch.
        </p>

        <div className="slider-head">
          <span className="slider-val">{steps.toLocaleString()} steps</span>
          <span className="slider-energy">{energy}% Energy</span>
        </div>

        <input
          className="step-slider"
          type="range"
          min="0"
          max="1000"
          step="10"
          value={steps}
          onChange={(e) => setSteps(Number(e.target.value))}
        />

        <div className="lab-btns">
          <motion.button whileTap={{ scale: 0.95 }} className="lab-btn accent" onClick={() => nudge(250)}>
            +250 Steps
          </motion.button>
          <motion.button whileTap={{ scale: 0.95 }} className="lab-btn" onClick={() => nudge(150)}>
            +150 Quick Walk
          </motion.button>
          <motion.button whileTap={{ scale: 0.95 }} className="lab-btn" onClick={() => nudge(-150)}>
            Sit Still (-15%)
          </motion.button>
          <motion.button whileTap={{ scale: 0.95 }} className="lab-btn" onClick={() => setSteps(0)}>
            Reset to 0%
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
