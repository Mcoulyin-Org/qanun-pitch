// Every cut, cue and voice line of the teaser, in frames at 30 fps.
// v3 cut: the original v1 voice timing (speed 1.0, original pauses), no Draft beat, quieter mix.
// When a new voice recording arrives, retime here; nothing else hard-codes a frame.
export const FPS = 30;
export const DURATION = 900; // 30.0 s

export type Shot = {from: number; dur: number; src: string; push?: [number, number]; pan?: [number, number]};

// Acts 1–2: graded stock footage (public/shots, cut by tools/cut-shots.sh).
export const FOOTAGE: Shot[] = [
  // Shot 1 is the real gazette page (components/Gazette.tsx), not stock: see GAZETTE_SHOT.
  {from: 0, dur: 72, src: 'shots/s1-macro-text.mp4', push: [1.06, 1.12], pan: [-30, 30]},
  {from: 72, dur: 75, src: 'shots/s2-contract-pen.mp4', push: [1.0, 1.07]},
  {from: 147, dur: 63, src: 'shots/s3-glasses.mp4', push: [1.02, 1.06]},
  {from: 210, dur: 60, src: 'shots/s4-desk-papers.mp4', push: [1.04, 1.12]},
  {from: 270, dur: 54, src: 'shots/s5-scattered.mp4', push: [1.06, 1.1], pan: [20, -20]},
  {from: 324, dur: 48, src: 'shots/s6-magnifier.mp4', push: [1.0, 1.06]},
  {from: 372, dur: 36, src: 'shots/s7-highlighter.mp4', push: [1.08, 1.14], pan: [24, -24]},
  {from: 408, dur: 36, src: 'shots/s8-lean-back.mp4', push: [1.02, 1.07]},
];
export const GAZETTE_SHOT = true; // shot 1 = JO n° 85 (2022) p. 5 macro instead of the stock book
export const CUT_TO_BLACK = 444; // 14.8 s: everything stops
export const LOGO_IN = 462; // 15.4 s: dark grid fades up
export const LOGO_HIT = 480; // 16.0 s: the gavel strikes (LOGO_IN + LogoMark HIT)
export const UI_IN = 570; // 19.0 s

// Act 4: real product shots. Missing files fall back to a marked placeholder. No Draft beat.
export const UI_SHOTS = [
  {from: 570, dur: 57, label: 'ASK', src: 'ui/ask.mp4', fallback: 'ui/ask-typing.mp4', trimBefore: 60},
  // On "Verify": the check recording if there is one, else the cited gazette page with Art. 8 marked.
  {from: 627, dur: 63, label: 'VERIFY', src: 'ui/check.mp4', gazette: true},
] as const;
export const END_LOGO = 690; // 23.0 s, with the last line
export const TAGLINE_IN = 708;
export const HANDOFF = 846; // 28.2 s: logo and tagline leave, slide 1's ground remains

// Voice lines as placed in public/audio/vo.wav (Kokoro af_heart at 1.0, see tools/vo/place.py).
export const VO = [
  {from: 24, to: 128, text: 'Every day, legal decisions shape businesses… and lives.'},
  {from: 147, to: 216, text: "But understanding the law isn't always simple."},
  {from: 270, to: 353, text: 'Information is scattered. Documents are complex.'},
  {from: 358, to: 443, text: "And finding an answer isn't enough. You need to trust it."},
  {from: 492, to: 523, text: 'Introducing Qanun.'},
  {from: 579, to: 634, text: 'Understand. Verify. Create.'},
  {from: 690, to: 836, text: 'The Algerian Legal Workbench. Powered by AI, grounded in the Journal Officiel.'},
];
