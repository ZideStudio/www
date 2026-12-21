'use client';

import { motion } from 'motion/react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  /** Delay (in seconds) before the element appears. Leaving the viewport is never delayed. */
  delay?: number;
  /** Share of the element (0 to 1) that must be visible to trigger the animation. */
  amount?: number;
  /** Stay in place once shown. Until then the element is dimmed rather than hidden, and does not move (`direction` is ignored). */
  once?: boolean;
  /** For content of the first screen: a CSS fade, which does not wait for JavaScript to show it. */
  immediate?: boolean;
};

const OFFSET = 56;
const DIMMED_OPACITY = 0.4;

const OFFSETS: Record<RevealDirection, { x: number; y: number }> = {
  up: { x: 0, y: OFFSET },
  down: { x: 0, y: -OFFSET },
  left: { x: -OFFSET, y: 0 },
  right: { x: OFFSET, y: 0 },
  none: { x: 0, y: 0 },
};

/** Fades an element in when it enters the viewport and, unless `once` is set, back out when it leaves it, in both scroll directions. */
export const Reveal = ({ children, className, direction = 'up', delay = 0, amount = 0.2, once = false, immediate }: RevealProps) => {
  if (immediate) {
    return (
      <div className={`fade-up ${className ?? ''}`} style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ scale: 0.96, ...(once ? { opacity: DIMMED_OPACITY } : { opacity: 0, ...OFFSETS[direction] }) }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0, transition: { duration: 0.8, delay, ease: 'easeOut' } }}
      viewport={{ amount, once }}
      transition={{ duration: 0.4, ease: 'easeIn' }}
    >
      {children}
    </motion.div>
  );
};
