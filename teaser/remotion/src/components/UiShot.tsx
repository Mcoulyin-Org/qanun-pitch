import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Video} from '@remotion/media';
import {C, FONT} from '../theme';

// A real screen recording of Qanun in a minimal dark frame, floating on the slide ground.
// `src` null shows a clearly marked placeholder (the recording is still to come).
export const UiShot: React.FC<{
  dur: number;
  label: string;
  src: string | null;
  still?: string;
  trimBefore?: number;
  enter?: boolean;
  exit?: boolean;
  children?: React.ReactNode;
}> = ({dur, label, src, still, trimBefore = 0, enter, exit, children}) => {
  const f = useCurrentFrame();
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const push = interpolate(f, [0, dur], [1.0, 1.04], {extrapolateRight: 'clamp'});
  const inK = enter ? interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp', easing: ease}) : 1;
  const outK = exit ? interpolate(f, [dur - 12, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const labelK = interpolate(f, [4, 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const W = 1560;
  const H = (W * 9) / 16;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: inK * outK}}>
      <div
        style={{
          width: W,
          height: H,
          position: 'relative',
          borderRadius: 18,
          overflow: 'hidden',
          border: `1px solid ${C.border}`,
          boxShadow: '0 40px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(47,184,134,0.06)',
          scale: String(push * (0.96 + 0.04 * inK)),
          translate: `0px ${(1 - inK) * 30}px`,
          backgroundColor: C.bg,
        }}
      >
        {children ? (
          children
        ) : src ? (
          <Video src={staticFile(src)} muted trimBefore={trimBefore} style={{width: '100%', height: '100%'}} />
        ) : still ? (
          <Img src={staticFile(still)} style={{width: '100%', height: '100%'}} />
        ) : (
          <AbsoluteFill
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              color: C.muted,
              fontFamily: FONT.mono,
              fontSize: 30,
              border: `2px dashed ${C.border}`,
              borderRadius: 18,
            }}
          >
            {label} · product recording goes here (public/{`ui/${label.toLowerCase()}.mp4`})
          </AbsoluteFill>
        )}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 180,
          bottom: 52,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontFamily: FONT.mono,
          fontSize: 22,
          letterSpacing: 1,
          color: C.mint,
          opacity: labelK,
        }}
      >
        <span style={{width: 40 * labelK, height: 2, backgroundColor: C.mint, display: 'inline-block'}} />
        {label}
      </div>
    </AbsoluteFill>
  );
};
