'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './WhyUs.module.css';
import { LUXURY_EASE, Reveal, StaggerList, StaggerListItem } from '../MotionPrimitives';

const WHY_ITEMS = [
  'Friendly private driver, comfortable car',
  'Airport transfers and vacation travel',
  'Hotel and castle transfers across the country',
  'Advanced booking platform for seamless reservations',
  'Flexible stops and timings to fit your schedule',
];

export default function WhyUs() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          {/* Text */}
          <div className={styles.text}>
            <Reveal y={22}>
              <h2 className={styles.heading}>
                Luxury Private Transfers across Ireland
              </h2>
              <p className={styles.sub}>Professional chauffeur services &amp; custom itineraries</p>
            </Reveal>

            <StaggerList className={styles.list} staggerDelay={0.08}>
              {WHY_ITEMS.map((item, idx) => (
                <StaggerListItem key={idx} x={-16} y={0}>
                  {item}
                </StaggerListItem>
              ))}
            </StaggerList>

            <Reveal delay={0.25} y={14}>
              <Link href="/contact" className={styles.link}>
                <span>Plan your trip today</span>
                <span className={styles.linkArrow} aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>

          {/* Image */}
          <motion.div
            className={styles.imgWrap}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
          >
            <Image
              src="/service_airport.png"
              alt="Luxury private transfer vehicle"
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className={styles.img}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
