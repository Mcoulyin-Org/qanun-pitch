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
  CUT_TO_BLACK, END_LOGO, FOOTAGE, GAZETTE_SHOT, HANDOFF, LOGO_HIT, LOGO_IN, TAGLINE_IN, UI_IN, UI_SHOTS, VO,
} from './timeline';

loadFonts();

// Files present in public/ui. Add 'ui/ask.mp4', 'ui/check.mp4', 'ui/draft.mp4' as recordings land.
const UI_AVAILABLE = new Set<string>(['ui/ask-typing.mp4']);
// Set to true once public/audio/vo.wav (the recorded voiceover, aligned to frame 0) exists.
const VO_AVAILABLE = true;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

export type TeaserProps = {showScript: boolean};

export const Teaser: React.FC<TeaserProps> = ({showScript}) => {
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

      {showScript ? <ScriptOverlay /> : null}
      <Mix />
    </AbsoluteFill>
  );
};

const FadeFromBlack: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor: '#000', opacity: interpolate(f, [0, 20], [1, 0], clamp)}} />;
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
const Mix: React.FC = () => {
  const duck = (f: number) => (VO_AVAILABLE && VO.some((l) => f >= l.from - 4 && f < l.to + 6) ? 0.4 : 1);
  return (
    <>
      {VO_AVAILABLE ? <Audio src={staticFile('audio/vo.wav')} /> : null}
      {/* Acts 1–2: room tone + a tense bed that builds, then stops dead at the cut to black */}
      <Sequence durationInFrames={CUT_TO_BLACK} name="Room tone">
        <Audio src={sfx('447')} volume={(f) => interpolate(f, [0, 30, CUT_TO_BLACK - 3, CUT_TO_BLACK], [0, 0.32, 0.32, 0], clamp)} />
      </Sequence>
      <Sequence durationInFrames={CUT_TO_BLACK} name="Music A · Silent Descent">
        <Audio
          src={staticFile('audio/music/mixkit-614.mp3')}
          trimBefore={36 * 30}
          volume={(f) => interpolate(f, [0, 30, 400, CUT_TO_BLACK - 2, CUT_TO_BLACK], [0, 0.75, 0.95, 0.95, 0], clamp) * duck(f)}
        />
      </Sequence>
      <Sequence from={78} durationInFrames={45} name="Page turn">
        <Audio src={sfx('1104')} volume={0.5} />
      </Sequence>
      <Sequence from={150} durationInFrames={60} name="Typing">
        <Audio src={sfx('2532')} volume={(f) => interpolate(f, [0, 8, 50, 60], [0, 0.22, 0.22, 0], clamp)} />
      </Sequence>
      <Sequence from={214} durationInFrames={45} name="Page turn 2">
        <Audio src={sfx('1105')} volume={0.42} />
      </Sequence>
      <Sequence from={272} durationInFrames={90} name="Papers">
        <Audio src={sfx('2379')} volume={(f) => interpolate(f, [0, 5, 70, 90], [0, 0.35, 0.3, 0], clamp)} />
      </Sequence>
      <Sequence from={360} durationInFrames={CUT_TO_BLACK - 360} name="Riser">
        <Audio src={sfx('645')} trimBefore={(9 - 2.8) * 30} volume={(f) => interpolate(f, [0, 60, 82, 84], [0.15, 0.6, 0.6, 0], clamp)} />
      </Sequence>
      {/* Act 3: silence, then the strike */}
      <Sequence from={LOGO_HIT} durationInFrames={60} name="Gavel knock">
        <Audio src={sfx('2182')} volume={0.95} />
      </Sequence>
      <Sequence from={LOGO_HIT} durationInFrames={60} name="Sub hit">
        <Audio src={sfx('2299')} volume={0.7} />
      </Sequence>
      <Sequence from={LOGO_HIT + 6} name="Music B · Opalescent">
        <Audio
          src={staticFile('audio/music/mixkit-593.mp3')}
          trimBefore={56 * 30}
          volume={(f) => interpolate(f, [0, 50, HANDOFF - LOGO_HIT - 6, 888 - LOGO_HIT - 6], [0, 0.7, 0.75, 0], clamp) * duck(f + LOGO_HIT + 6)}
        />
      </Sequence>
      {/* Act 4: a few quiet UI ticks */}
      <Sequence from={598} durationInFrames={30} name="Tick">
        <Audio src={sfx('2568')} volume={0.3} />
      </Sequence>
      <Sequence from={640} durationInFrames={30} name="Tick 2">
        <Audio src={sfx('3124')} volume={0.25} />
      </Sequence>
      <Sequence from={700} durationInFrames={30} name="Tick 3">
        <Audio src={sfx('2568')} volume={0.22} />
      </Sequence>
      <Sequence from={END_LOGO - 6} durationInFrames={60} name="Air">
        <Audio src={sfx('1489')} volume={0.2} />
      </Sequence>
    </>
  );
};
