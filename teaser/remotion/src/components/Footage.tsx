import React from 'react';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Video} from '@remotion/media';
import type {Shot} from '../timeline';

// One graded stock shot with a slow push (and optional drift). Rendered inside a <Sequence>.
export const Footage: React.FC<{shot: Shot}> = ({shot}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, shot.dur], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  const [s0, s1] = shot.push ?? [1, 1.05];
  const [p0, p1] = shot.pan ?? [0, 0];
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
      <Video
        src={staticFile(shot.src)}
        muted
        style={{width: '100%', height: '100%', objectFit: 'cover', scale: String(s0 + (s1 - s0) * k), translate: `${p0 + (p1 - p0) * k}px 0px`}}
      />
    </AbsoluteFill>
  );
};

// Film grain + vignette for the problem acts only.
export const FilmLook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="1920" height="1080" style={{position: 'absolute', opacity: 0.09, mixBlendMode: 'overlay'}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 24} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1920" height="1080" filter="url(#grain)" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};
