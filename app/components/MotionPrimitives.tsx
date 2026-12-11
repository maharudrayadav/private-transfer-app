'use client';

import type { ReactNode } from 'react';
import { motion, useScroll, useSpring, type HTMLMotionProps } from 'framer-motion';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #0F4C3A 0%, #2B7A62 60%, #C8A45D 100%)',
        transformOrigin: '0% 50%',
        zIndex: 1200,
        pointerEvents: 'none',
      }}
    />
  );
}

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
}

export function Reveal({
  children,
  delay = 0,
  y = 26,
  x = 0,
  scale = 1,
  duration = 0.65,
  className,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  delayChildren = 0.05,
  className,
  ...rest
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  y?: number;
  x?: number;
}

export function StaggerItem({
  children,
  y = 24,
  x = 0,
  className,
  ...rest
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, x },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          transition: {
            duration: 0.6,
            ease: LUXURY_EASE,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerListProps extends Omit<HTMLMotionProps<'ul'>, 'children'> {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerList({
  children,
  staggerDelay = 0.08,
  delayChildren = 0.05,
  className,
  ...rest
}: StaggerListProps) {
  return (
    <motion.ul
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.ul>
  );
}

interface StaggerListItemProps extends Omit<HTMLMotionProps<'li'>, 'children'> {
  children: ReactNode;
  y?: number;
  x?: number;
}

export function StaggerListItem({
  children,
  y = 0,
  x = -16,
  className,
  ...rest
}: StaggerListItemProps) {
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y, x },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          transition: {
            duration: 0.55,
            ease: LUXURY_EASE,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.li>
  );
}
