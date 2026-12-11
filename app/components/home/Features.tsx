'use client';

import { ShieldCheck, Banknote, Car } from 'lucide-react';
import styles from './Features.module.css';
import { Reveal, StaggerContainer, StaggerItem } from '../MotionPrimitives';

const features = [
  { icon: <ShieldCheck />, title: 'Safety First',           desc: 'Travel with fully licensed and insured professional drivers, ensuring the highest safety standards.' },
  { icon: <Banknote />, title: 'Transparent Pricing',     desc: 'No hidden fees, no surprises. Enjoy fixed and competitive rates for premium transportation across Ireland.' },
  { icon: <Car />, title: 'Luxury & Comfort',         desc: 'Travel in style with our fleet of luxury sedans and spacious MPVs, tailored to your comfort.' },
];

export default function Features() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Reveal y={22}>
          <h2 className={`section-title ${styles.center}`}>Experience Travel Tailored Just for You</h2>
        </Reveal>
        <StaggerContainer className={styles.grid} staggerDelay={0.12}>
          {features.map((f, i) => (
            <StaggerItem key={i} style={{ display: 'flex' }}>
              <div className={styles.card} style={{ width: '100%' }}>
                <div className={styles.icon}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
