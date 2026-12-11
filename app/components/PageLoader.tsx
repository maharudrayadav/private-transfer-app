'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 320);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'linear-gradient(135deg, #082E23 0%, #0F4C3A 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.25rem',
            pointerEvents: 'none',
          }}
        >
          <motion.img
            src="/logo.png"
            alt="Private Transfers"
            initial={{ opacity: 0.7, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: '72px', objectFit: 'contain', filter: 'brightness(1.12)' }}
          />

          <div
            style={{
              width: '44px',
              height: '44px',
              border: '3px solid rgba(212,175,55,0.22)',
              borderTop: '3px solid #d4af37',
              borderRadius: '50%',
              animation: 'spin 0.75s linear infinite',
            }}
          />

          <p style={{
            color: 'rgba(255,255,255,0.65)',
            fontSize: '0.78rem',
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
            fontFamily: 'Inter, sans-serif',
          }}>
            Private Transfers Ireland
          </p>

          <style>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
