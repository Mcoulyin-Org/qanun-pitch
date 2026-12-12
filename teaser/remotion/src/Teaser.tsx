import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {Footage, FilmLook} from './components/Footage';
import {GazetteMacro, GazetteSource} from './components/Gazette';
import {Ground} from './components/Ground';
import {LogoMark} from './components/LogoMark';
import {UiShot} from './components/UiShot';
import {loadFonts} from './fonts';
import {C, FONT} from './theme';
import {
  CUT_TO_BLACK, DURATION, END_LOGO, FOOTAGE, GAZETTE_SHOT, HANDOFF, LOGO_HIT, LOGO_IN, TAGLINE_IN, UI_IN, UI_SHOTS, VO,
} from './timeline';

loadFonts();

// Files present in public/ui. Add 'ui/ask.mp4', 'ui/check.mp4', 'ui/draft.mp4' as recordings land.
const UI_AVAILABLE = new Set<string>(['ui/ask-typing.mp4']);
// public/audio/vo.wav (aligned to frame 0) exists. The visual cut never uses it.
const VO_AVAILABLE = true;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

// visual: the cut without voice. The music carries it, and 2.39:1 bars frame the problem until the cut to black.
export type TeaserProps = {showScript: boolean; visual: boolean};

export const Teaser: React.FC<TeaserProps> = ({showScript, visual}) => {
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* Acts 1–2: the problem */}
      {FOOTAGE.map((shot) => (
        <Sequence key={shot.src} from={shot.from} durationInFrames={shot.dur} name={shot.src}>
          {GAZETTE_SHOT && shot.from === 0 ? <GazetteMacro dur={shot.dur} /> : <Footage shot={shot} />}
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={CUT_TO_BLACK} name="Film look">
        <FilmLook />
        {visual ? <Letterbox /> : null}
        <FadeFromBlack />
      </Sequence>

      {/* Acts 3–4: slide 1's ground stays from here to the last frame */}
      <Sequence from={LOGO_IN} name="Ground">
        <GroundIn />
      </Sequence>
      <Sequence from={LOGO_IN} durationInFrames={UI_IN - LOGO_IN + 12} name="Logo reveal">
        <Reveal />
      </Sequence>
      {UI_SHOTS.map((s, i) => {
        const src = UI_AVAILABLE.has(s.src) ? s.src : 'fallback' in s && UI_AVAILABLE.has(s.fallback) ? s.fallback : null;
        return (
          <Sequence key={s.label} from={s.from} durationInFrames={s.dur} name={`UI ${s.label}`}>
            <UiShot
              dur={s.dur}
              label={s.label}
              src={src}
              trimBefore={src && src !== s.src && 'trimBefore' in s ? s.trimBefore : 0}
              enter={i === 0}
              exit={i === UI_SHOTS.length - 1}
            >
              {!UI_AVAILABLE.has(s.src) && 'gazette' in s ? <GazetteSource dur={s.dur} /> : null}
            </UiShot>
          </Sequence>
        );
      })}
      <Sequence from={END_LOGO} name="End logo + tagline">
        <EndCard />
      </Sequence>

      {showScript && !visual ? <ScriptOverlay /> : null}
      <Mix visual={visual} />
    </AbsoluteFill>
  );
};

const FadeFromBlack: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor: '#000', opacity: interpolate(f, [0, 20], [1, 0], clamp)}} />;
};

// 2.39:1 bars over the problem: the frame feels narrow until Qanun opens it.
const Letterbox: React.FC = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [0, 40], [180, 138], {...clamp, easing: ease});
  const bar = {position: 'absolute', left: 0, right: 0, height: h, backgroundColor: '#000'} as const;
  return (
    <AbsoluteFill>
      <div style={{...bar, top: 0}} />
      <div style={{...bar, bottom: 0}} />
    </AbsoluteFill>
  );
};

const GroundIn: React.FC = () => {
  const f = useCurrentFrame();
  return <Ground opacity={interpolate(f, [0, 14], [0, 1], {...clamp, easing: ease})} />;
};

const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [UI_IN - LOGO_IN - 4, UI_IN - LOGO_IN + 10], [1, 0], clamp);
  const settle = 1 + 0.025 * Math.exp(-Math.max(0, f - (LOGO_HIT - LOGO_IN)) / 10) * (f >= LOGO_HIT - LOGO_IN ? 1 : 0);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: out}}>
      <div style={{scale: String(settle), translate: `0px ${(1 - out) * -24}px`}}>
        <LogoMark t={f} width={1000} />
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const inK = interpolate(f, [0, 18], [0, 1], {...clamp, easing: ease});
  const tagK = interpolate(f, [TAGLINE_IN - END_LOGO, TAGLINE_IN - END_LOGO + 20], [0, 1], {...clamp, easing: ease});
  const outK = interpolate(f, [HANDOFF - END_LOGO, HANDOFF - END_LOGO + 18], [1, 0], {...clamp, easing: Easing.in(Easing.cubic)});
  const lift = (1 - outK) * -12;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 54, opacity: outK}}>
      <div style={{opacity: inK, translate: `0px ${(1 - inK) * 16 + lift}px`}}>
        <LogoMark t={400} width={760} />
      </div>
      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 44,
          color: C.fg,
          opacity: tagK * 0.92,
          translate: `0px ${(1 - tagK) * 14 + lift}px`,
          letterSpacing: -0.3,
        }}
      >
        Making Algerian law accessible, actionable and{' '}
        <span style={{fontFamily: FONT.serif, fontStyle: 'italic', color: C.mint, fontSize: 50}}>verifiable.</span>
      </div>
    </AbsoluteFill>
  );
};

// Preview aid until the voice is recorded: the line being spoken, small, at the bottom.
const ScriptOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const line = VO.find((l) => f >= l.from && f < l.to);
  if (!line) return null;
  const k = Math.min(interpolate(f, [line.from, line.from + 6], [0, 1], clamp), interpolate(f, [line.to - 6, line.to], [1, 0], clamp));
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 18}}>
      <div style={{fontFamily: FONT.mono, fontSize: 22, color: 'rgba(235,243,239,0.75)', backgroundColor: 'rgba(0,0,0,0.45)', padding: '6px 14px', borderRadius: 6, opacity: k}}>
        VO · {line.text}
      </div>
    </AbsoluteFill>
  );
};

// Sound design (creative-direction.md §6). Mixkit assets, licences in ../assets/SOURCES.md.
const sfx = (id: string) => staticFile(`audio/sfx/mixkit-${id}.wav`);
// Visual cut: no voice, so music and effects sit higher (the v1 levels, riser kept soft).
const Mix: React.FC<{visual: boolean}> = ({visual}) => {
  const voice = VO_AVAILABLE && !visual;
  const v = (withVoice: number, without: number) => (voice ? withVoice : without);
  const duck = (f: number) => (voice && VO.some((l) => f >= l.from - 4 && f < l.to + 6) ? 0.28 : 1);
  return (
    <>
      {voice ? <Audio src={staticFile('audio/vo.wav')} /> : null}
      {/* Acts 1–2: room tone + a tense bed that builds, then stops dead at the cut to black */}
      <Sequence durationInFrames={CUT_TO_BLACK} name="Room tone">
        <Audio src={sfx('447')} volume={(f) => interpolate(f, [0, 30, CUT_TO_BLACK - 3, CUT_TO_BLACK], [0, v(0.16, 0.26), v(0.16, 0.26), 0], clamp)} />
      </Sequence>
      <Sequence durationInFrames={CUT_TO_BLACK} name="Music A · Silent Descent">
        <Audio
          src={staticFile('audio/music/mixkit-614.mp3')}
          trimBefore={36 * 30}
          volume={(f) => interpolate(f, [0, 24, CUT_TO_BLACK - 40, CUT_TO_BLACK - 2, CUT_TO_BLACK], [0, v(0.42, 0.7), v(0.55, 0.9), v(0.55, 0.9), 0], clamp) * duck(f)}
        />
      </Sequence>
      <Sequence from={78} durationInFrames={45} name="Page turn">
        <Audio src={sfx('1104')} volume={v(0.28, 0.42)} />
      </Sequence>
      <Sequence from={150} durationInFrames={44} name="Typing">
        <Audio src={sfx('2532')} volume={(f) => interpolate(f, [0, 6, 36, 44], [0, v(0.12, 0.18), v(0.12, 0.18), 0], clamp)} />
      </Sequence>
      <Sequence from={214} durationInFrames={45} name="Page turn 2">
        <Audio src={sfx('1105')} volume={v(0.24, 0.36)} />
      </Sequence>
      <Sequence from={272} durationInFrames={80} name="Papers">
        <Audio src={sfx('2379')} volume={(f) => interpolate(f, [0, 5, 60, 80], [0, v(0.2, 0.3), v(0.17, 0.26), 0], clamp)} />
      </Sequence>
      <Sequence from={CUT_TO_BLACK - 48} durationInFrames={48} name="Riser">
        <Audio src={sfx('645')} trimBefore={(9 - 1.6) * 30} volume={(f) => interpolate(f, [0, 36, 46, 48], [0, v(0.12, 0.16), v(0.12, 0.16), 0], clamp)} />
      </Sequence>
      {/* Act 3: silence, then the strike */}
      <Sequence from={LOGO_HIT} durationInFrames={60} name="Gavel knock">
        <Audio src={sfx('2182')} volume={v(0.7, 0.9)} />
      </Sequence>
      <Sequence from={LOGO_HIT} durationInFrames={60} name="Sub hit">
        <Audio src={sfx('2299')} volume={v(0.45, 0.65)} />
      </Sequence>
      <Sequence from={LOGO_HIT + 6} name="Music B · Opalescent">
        <Audio
          src={staticFile('audio/music/mixkit-593.mp3')}
          trimBefore={56 * 30}
          volume={(f) => interpolate(f, [0, 40, HANDOFF - LOGO_HIT - 6, DURATION - 12 - LOGO_HIT - 6], [0, v(0.4, 0.68), v(0.42, 0.72), 0], clamp) * duck(f + LOGO_HIT + 6)}
        />
      </Sequence>
      {/* Act 4: a few quiet UI ticks */}
      <Sequence from={598} durationInFrames={30} name="Tick">
        <Audio src={sfx('2568')} volume={v(0.16, 0.26)} />
      </Sequence>
      <Sequence from={640} durationInFrames={30} name="Tick 2">
        <Audio src={sfx('3124')} volume={v(0.14, 0.22)} />
      </Sequence>
      <Sequence from={END_LOGO - 6} durationInFrames={60} name="Air">
        <Audio src={sfx('1489')} volume={v(0.12, 0.2)} />
      </Sequence>
    </>
  );
};
