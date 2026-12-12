// Fallback deck for a venue PC without a browser: one full-bleed render per slide, speaker notes in the notes pane.
// Run from a folder where pptxgenjs is installed: node build-pptx.js <qanun-pitch dir>
const fs = require('fs'), path = require('path'), pptxgen = require('pptxgenjs');
const root = process.argv[2] || path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const notes = [...html.matchAll(/<aside class="notes">([\s\S]*?)<\/aside>/g)].map(m => m[1].trim());
const titles = ['The problem', 'Who it is for', 'Qanun', 'Three design choices', 'How it works', 'Numbers', 'One command, any model', 'The law, with its page'];

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'Qanun: the law, with its page';
pres.author = 'Mcoulyin';
notes.forEach((n, i) => {
  const s = pres.addSlide();
  s.background = { color: '0A110E' };
  s.addImage({ path: path.join(root, 'export/slides', `slide-${i + 1}.png`), x: 0, y: 0, w: 10, h: 5.625,
               altText: titles[i] });
  s.addNotes(n);
});
pres.writeFile({ fileName: path.join(root, 'qanun-pitch.pptx') }).then(f => console.log('wrote', f, notes.length, 'slides'));
