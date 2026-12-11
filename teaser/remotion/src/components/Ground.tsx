import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../theme';

// Slide 1's ground, pixel for pixel: `.slide.dark` in the deck (1 px mint lines on a 48 px grid).
export const Ground: React.FC<{opacity?: number}> = ({opacity = 1}) => (
  <AbsoluteFill
    style={{
      opacity,
      backgroundColor: C.bg,
      backgroundImage: `linear-gradient(to right, ${C.grid} 1px, transparent 1px), linear-gradient(to bottom, ${C.grid} 1px, transparent 1px)`,
      backgroundSize: '48px 48px',
      backgroundPosition: '0 0',
    }}
  />
);
