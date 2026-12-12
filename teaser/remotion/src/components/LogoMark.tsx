import React from 'react';
import {Easing, interpolate} from 'remotion';
import {GAVEL_HANDLE, GAVEL_HEAD, GLYPHS} from '../logoPaths';
import {C} from '../theme';

// The gavel-strike reveal of the brand motion (mcoulyin-backend/brand/motion), rebuilt for
// Quanun_logo 1.svg: the gavel swings and strikes, the ن slides out from under it, stretches and
// grows its arms, "Qan" rises through the baseline as it passes, the last n follows, the dot drops.
// `t` is frames since the reveal started; HIT is the strike. Pass t >= 200 for the settled logo.
export const HIT = 18;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const quartOut = (k: number) => 1 - Math.pow(1 - k, 4);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const inOut = Easing.inOut(Easing.cubic);
const backOut = Easing.out(Easing.back(1.4));

const N = {l: 220.927, r: 295.927, b: 69.5155, th: 7, arm: 7, top: 39.5155, rr: 6};
const N0 = {l: 84, w: 13};
const DOT = {x: 258.927, y: 41.5155, r: 7};
const GLYPH_X = {Q: 102, a: 150.6, n: 185.7};

const slide = (t: number) => quartOut(interpolate(t, [HIT, HIT + 26], [0, 1], clamp));
const leftEdge = (t: number) => lerp(N0.l, N.l, slide(t));
// First frame at which the sliding ن passes x (so each glyph rises as it goes by).
const passFrame = (x: number) => {
  for (let f = HIT; f < HIT + 40; f += 0.25) if (leftEdge(f) >= x) return f;
  return HIT + 40;
};
const RISE_AT = {Q: passFrame(GLYPH_X.Q), a: passFrame(GLYPH_X.a), n: passFrame(GLYPH_X.n), n2: HIT + 24};

function nounPath(t: number) {
  const s = slide(t);
  const l = lerp(N0.l, N.l, s);
  const w = lerp(N0.w, N.r - N.l, inOut(interpolate(s, [0.25, 1], [0, 1], clamp)));
  const r = l + w;
  const armH = (N.b - N.th - N.top) * inOut(interpolate(t, [HIT + 20, HIT + 32], [0, 1], clamp));
  const top = N.b - N.th - armH;
  const rr = Math.min(N.rr, w / 2);
  const a = N.arm;
  return [
    `M${l} ${top}`, `H${l + a}`, `V${N.b - N.th}`, `H${r - a}`, `V${top}`, `H${r}`,
    `V${N.b - rr}`, `A${rr} ${rr} 0 0 1 ${r - rr} ${N.b}`, `H${l + rr}`, `A${rr} ${rr} 0 0 1 ${l} ${N.b - rr}`, 'Z',
  ].join(' ');
}

export const LogoMark: React.FC<{t: number; width: number; accent?: string; ink?: string}> = ({
  t,
  width,
  accent = C.mint,
  ink = C.fg,
}) => {
  // Gavel: raised, swings down (ease-in), strikes at HIT, then a short damped wobble.
  const u = (t - HIT) / 30;
  const angle =
    t < HIT
      ? interpolate(t, [0, 5, HIT], [34, 34, 0], {...clamp, easing: Easing.in(Easing.cubic)})
      : -3.5 * Math.exp(-6 * u) * Math.cos(13 * u);
  const gavelIn = interpolate(t, [0, 6], [0, 1], clamp);
  const squash = t >= HIT ? 1 - 0.06 * Math.exp(-14 * u) : 1;

  const ripple = interpolate(t, [HIT, HIT + 20], [0, 1], clamp);
  const nounIn = t >= HIT ? 1 : 0;

  const glyph = (k: keyof typeof RISE_AT) => {
    const k01 = interpolate(t, [RISE_AT[k], RISE_AT[k] + 12], [0, 1], {...clamp, easing: backOut});
    return {transform: `translate(0px, ${lerp(36, 0, k01)}px)`, opacity: k01 > 0 ? 1 : 0};
  };

  const dotK = interpolate(t, [HIT + 28, HIT + 38], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const bounce = t > HIT + 38 ? -3 * Math.exp(-((t - HIT - 38) / 30) * 9) * Math.abs(Math.sin(((t - HIT - 38) / 30) * 14)) : 0;
  const dotY = lerp(DOT.y - 70, DOT.y, dotK) + bounce;

  return (
    <svg width={width} height={(width * 92) / 342} viewBox="0 0 342 92" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="baseline">
          <rect x="90" y="-60" width="260" height="131" />
        </clipPath>
      </defs>
      {/* strike ripple */}
      {t >= HIT && ripple < 1 ? (
        <ellipse
          cx={40}
          cy={82}
          rx={lerp(8, 70, ease(ripple))}
          ry={lerp(1.5, 9, ease(ripple))}
          fill="none"
          stroke={accent}
          strokeWidth={1.2}
          opacity={0.55 * (1 - ripple)}
        />
      ) : null}
      <g
        style={{
          opacity: gavelIn,
          transformOrigin: '78px 76px',
          transform: `rotate(${angle}deg) scale(${1 / squash}, ${squash})`,
        }}
      >
        <path d={GAVEL_HANDLE} stroke={accent} strokeWidth={8.1601} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={GAVEL_HEAD} stroke={accent} strokeWidth={8.1601} fill="none" />
      </g>
      <g clipPath="url(#baseline)">
        <path d={GLYPHS.Q} fill={ink} style={glyph('Q')} />
        <path d={GLYPHS.a} fill={ink} style={glyph('a')} />
        <path d={GLYPHS.n} fill={ink} style={glyph('n')} />
        <path d={GLYPHS.n2} fill={ink} style={glyph('n2')} />
      </g>
      {nounIn ? <path d={nounPath(t)} fill={ink} /> : null}
      {dotK > 0 ? <circle cx={DOT.x} cy={dotY} r={DOT.r} fill={accent} /> : null}
    </svg>
  );
};
