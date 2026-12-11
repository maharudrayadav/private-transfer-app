'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './FAQ.module.css';
import { LUXURY_EASE, Reveal, StaggerContainer, StaggerItem } from '../MotionPrimitives';

const faqs = [
  {
    q: 'How do I book an airport transfer?',
    a: 'Simply enter your pickup and drop-off locations, choose your vehicle, and complete your booking online.',
  },
  {
    q: 'What happens if my flight is delayed?',
    a: 'If you provide your flight number, we monitor your flight and adjust the pickup time whenever possible.',
  },
  {
    q: 'Where will I meet my driver?',
    a: 'Your driver will meet you at the designated airport pickup point. Meeting instructions will be included in your booking confirmation.',
  },
  {
    q: 'How much luggage can I bring?',
    a: 'Each vehicle has a luggage capacity. If you have extra or oversized luggage, please let us know when making your booking.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          <Reveal className={styles.left} x={-18} y={0}>
            <p className={styles.eyebrow}>FAQs</p>
            <h2 className={styles.heading}>Frequently Asked Questions</h2>
            <p className={styles.sub}>
              Everything you need to know before your journey. Can&apos;t find an answer?{' '}
              <a href="/contact">Get in touch.</a>
            </p>
          </Reveal>

          <StaggerContainer className={styles.right} staggerDelay={0.08}>
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <StaggerItem key={i} y={14}>
                  <div className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
                    <button
                      className={styles.question}
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <motion.span
                        className={styles.icon}
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      >
                        +
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="faq-answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: LUXURY_EASE }}
                          className={styles.answerWrap}
                        >
                          <p className={styles.answer}>{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
