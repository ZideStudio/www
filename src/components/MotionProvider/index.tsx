'use client';

import { MotionConfig } from 'motion/react';

type MotionProviderProps = {
  children: React.ReactNode;
};

/** Users who asked their system to reduce motion get fades only: no movement, scaling or layout animation. */
export const MotionProvider = ({ children }: MotionProviderProps) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;
