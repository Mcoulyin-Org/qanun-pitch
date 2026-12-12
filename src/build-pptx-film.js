// PowerPoint deck that opens on the 30 s teaser: slide 1 plays the film automatically and moves on to
// the problem slide when it ends (its last frame is that slide's ground). Then one render per slide.
// Run from a folder where pptxgenjs and jszip are installed: node build-pptx-film.js <qanun-pitch dir> <film.mp4>
// film.mp4: teaser/out/v3/qanun-teaser-v3.mp4 re-encoded to limited-range yuv420p (see README).
const fs = require('fs'), path = require('path'), pptxgen = require('pptxgenjs'), JSZip = require('jszip');
const root = process.argv[2] || path.join(__dirname, '..');
const film = process.argv[3];
const FILM_MS = 30000;
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const notes = [...html.matchAll(/<aside class="notes">([\s\S]*?)<\/aside>/g)].map(m => m[1].trim());
const titles = ['The problem', 'Who it is for', 'Qanun', 'Three design choices', 'How it works', 'Numbers', 'One command, any model', 'The law, with its page'];

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'Qanun: the law, with its page';
pres.author = 'Mcoulyin';

const intro = pres.addSlide();
intro.background = { color: '000000' };
intro.addMedia({ type: 'video', path: film, cover: 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'export/film-cover.png')).toString('base64'), x: 0, y: 0, w: 10, h: 5.625 });
intro.addNotes('Opening film (30 s). It starts on its own when the slideshow reaches this slide and moves to the problem slide when it ends. A click skips it.');

notes.forEach((n, i) => {
  const s = pres.addSlide();
  s.background = { color: '0A110E' };
  s.addImage({ path: path.join(root, 'export/slides', `slide-${i + 1}.png`), x: 0, y: 0, w: 10, h: 5.625, altText: titles[i] });
  s.addNotes(n);
});

(async () => {
  const zip = await JSZip.loadAsync(await pres.write({ outputType: 'nodebuffer' }));
  const file = 'ppt/slides/slide1.xml';
  let xml = await zip.file(file).async('string');
  const spid = xml.match(/<p:nvPicPr><p:cNvPr id="(\d+)"/)[1];
  // Start: automatically (play from 0 when the slide begins), then advance after the film's length.
  const timing = `<p:transition advTm="${FILM_MS}"/><p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>`
    + `<p:par><p:cTn id="2" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>`
    + `<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>`
    + `<p:par><p:cTn id="4" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="afterEffect"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>`
    + `<p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="5" dur="${FILM_MS}" fill="hold"/><p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl></p:cBhvr></p:cmd>`
    + `</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>`
    + `<p:video><p:cMediaNode vol="100000"><p:cTn id="6" fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn><p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl></p:cMediaNode></p:video>`
    + `</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>`;
  xml = xml.replace(/<p:transition[^>]*\/>|<p:timing>[\s\S]*?<\/p:timing>/g, '');
  xml = xml.replace('</p:cSld>', '</p:cSld>' + '%%').replace(/%%(<p:clrMapOvr>[\s\S]*?<\/p:clrMapOvr>)?/, (m, c) => (c || '') + timing);
  zip.file(file, xml);
  const out = path.join(root, 'qanun-pitch-with-film.pptx');
  fs.writeFileSync(out, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  console.log('wrote', out, notes.length + 1, 'slides, video shape', spid);
})();
