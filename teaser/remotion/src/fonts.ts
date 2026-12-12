import {continueRender, delayRender, staticFile} from 'remotion';

// The deck's fonts, from qanun-pitch/assets/fonts (OFL).
const FACES: [string, string, FontFaceDescriptors][] = [
  ['Instrument Sans', 'fonts/InstrumentSans-Regular.ttf', {weight: '400'}],
  ['Instrument Serif', 'fonts/InstrumentSerif-Italic.ttf', {style: 'italic'}],
  ['IBM Plex Mono', 'fonts/IBMPlexMono-Regular.ttf', {weight: '400'}],
];

let loaded = false;
export const loadFonts = () => {
  if (loaded) return;
  loaded = true;
  const handle = delayRender('fonts');
  Promise.all(
    FACES.map(([family, file, desc]) => {
      const face = new FontFace(family, `url(${staticFile(file)})`, desc);
      document.fonts.add(face);
      return face.load();
    }),
  ).then(() => continueRender(handle));
};
