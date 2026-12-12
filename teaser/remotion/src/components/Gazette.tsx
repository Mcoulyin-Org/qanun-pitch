import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme';

// Journal officiel n° 85 of 19 Dec 2022, page 5 (Loi 22-23, auto-entrepreneur), rendered at 7×.
// The real source the Ask answer cites: Art. 8 is the bottom of the right column.
const SRC = 'jo/F2022085-p5.jpg';
const PW = 4165; // page image size
const PH = 5894;
const ART8 = {x: 2160, y: 5095, w: 1820, h: 400};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Shot 1: an extreme close-up drifting across the dense left column, shallow focus, lamp-warm.
export const GazetteMacro: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const scale = 1.55 + 0.12 * k;
  // Region: the "Vu la loi…" visas, left column.
  const cx = 820 + 260 * k;
  const cy = 1650 - 80 * k;
  const page = (
    <Img
      src={staticFile(SRC)}
      style={{
        position: 'absolute',
        width: PW,
        height: PH,
        left: 960 - cx * scale,
        top: 540 - cy * scale,
        scale: String(scale),
        transformOrigin: '0 0',
      }}
    />
  );
  return (
    <AbsoluteFill style={{backgroundColor: '#0d0c0a', overflow: 'hidden', perspective: 1400}}>
      <AbsoluteFill style={{rotate: '-7deg', transform: 'rotateX(34deg)', transformOrigin: '50% 60%', scale: '1.25'}}>
        {/* soft layer everywhere, sharp band through the middle: macro depth of field */}
        <AbsoluteFill style={{filter: 'blur(7px)'}}>{page}</AbsoluteFill>
        <AbsoluteFill
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 30%, black 44%, black 56%, transparent 70%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 30%, black 44%, black 56%, transparent 70%)',
            filter: 'blur(0.4px)',
          }}
        >
          {page}
        </AbsoluteFill>
      </AbsoluteFill>
      {/* desk-lamp grade: warm key from the top left, falling into teal shadow */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 80% at 30% 35%, rgba(255,196,120,0.10), rgba(8,22,20,0.62) 75%)', mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{background: 'rgba(10,17,14,0.28)'}} />
    </AbsoluteFill>
  );
};

// Act 4 "Verify": the gazette page as the source panel shows it, Art. 8 marked.
export const GazetteSource: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const k = interpolate(f, [0, dur], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const mark = interpolate(f, [10, 26], [0, 1], {...clamp, easing: ease});
  // Frame on Art. 8, pushing in slowly.
  const scale = 0.4 + 0.06 * k;
  const fx = ART8.x + 640;
  const fy = ART8.y + 60 - 320 * (1 - k);
  const W = 1560;
  const H = (W * 9) / 16;
  return (
    <AbsoluteFill style={{backgroundColor: '#FFFFFF', overflow: 'hidden', width: W, height: H}}>
      <div style={{position: 'absolute', left: W / 2 - fx * scale, top: H / 2 - fy * scale, width: PW, height: PH, scale: String(scale), transformOrigin: '0 0'}}>
        <Img src={staticFile(SRC)} style={{width: PW, height: PH}} />
        <div
          style={{
            position: 'absolute',
            left: ART8.x - 30,
            top: ART8.y - 24,
            width: (ART8.w + 60) * mark,
            height: ART8.h + 48,
            backgroundColor: 'rgba(47,184,134,0.16)',
            borderLeft: `${12}px solid ${C.mint}`,
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 28,
          bottom: 24,
          fontFamily: FONT.mono,
          fontSize: 20,
          color: C.fg,
          backgroundColor: 'rgba(10,17,14,0.88)',
          border: `1px solid ${C.border}`,
          padding: '8px 14px',
          borderRadius: 8,
          opacity: mark,
        }}
      >
        Loi n° 22-23 · art. 8 · JO n° 85 (2022) · p. 5
      </div>
    </AbsoluteFill>
  );
};
