'use client';

import { CheckCircle } from 'lucide-react';
import styles from './InfoBlock.module.css';
import { Reveal, StaggerList, StaggerListItem } from '../MotionPrimitives';

const HIGHLIGHTS = [
  'Private airport transfers and long-distance chauffeur journeys',
  'Business travel, hotels and event transport',
  'Premium vehicles, discreet service and clear booking details',
];

export default function InfoBlock() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.content}`}>
        <Reveal y={22}>
          <h2 className={styles.mainTitle}>Private Chauffeur Transfers Across Ireland</h2>
        </Reveal>
        <Reveal delay={0.1} y={18}>
          <p className={styles.mainSubtitle}>
            Whether you&apos;re arriving at Dublin Airport, travelling for business, attending an event or heading to a hotel, PrivateTransfers.ie offers private chauffeur service tailored to your journey.
          </p>
        </Reveal>

        <Reveal delay={0.16} scale={0.97} y={24}>
          <div className={styles.glassCard}>
            <h3 className={styles.cardTitle}>Why Choose Our Chauffeur Service in Ireland?</h3>
            <p className={styles.cardDesc}>
              Our professional chauffeurs, premium fleet and friendly service make private travel comfortable, punctual and easy to arrange.
            </p>
            <StaggerList className={styles.list} staggerDelay={0.1} delayChildren={0.1}>
              {HIGHLIGHTS.map((text, idx) => (
                <StaggerListItem key={idx} x={-16} y={0}>
                  <CheckCircle className={styles.icon} strokeWidth={1.5} />
                  <span>{text}</span>
                </StaggerListItem>
              ))}
            </StaggerList>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
