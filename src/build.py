"""Assemble index.html from src/deck.template.html: inline the wordmark, icons and the hero plate."""
import re
from pathlib import Path

src = Path(__file__).parent
root = src.parent
html = (src / 'deck.template.html').read_text()

wm = (src / 'wordmark.svg').read_text().strip()
wm_dark = wm.replace('#111C17', '#EBF3EF').replace('#0E5A43', '#2FB886')
icons = (src / 'icons.txt').read_text().split('\n@@\n')

hero = (src / 'hero.svg').read_text().strip()
# every unclassed page mark joins the page's entrance; classed parts (trace, marker, labels) keep their own
hero = re.sub(r'<(rect|circle) (?!class=)', r'<\1 class="h-page" ', hero)

for key, val in {
    '{{WORDMARK_LIGHT}}': wm, '{{WORDMARK_DARK}}': wm_dark, '{{HERO}}': hero,
    '{{ICON_ASK}}': icons[0], '{{ICON_CHECK}}': icons[1], '{{ICON_DRAFT}}': icons[2],
}.items():
    assert key in html, key
    html = html.replace(key, val)

(root / 'index.html').write_text(html)
print('index.html', len(html), 'bytes')
