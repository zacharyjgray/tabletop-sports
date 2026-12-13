// Export a rendered page as a layered SVG (rects + live text) for Figma import.
// Usage: PW=$(npm root -g)/playwright node tools/export-figma-svg.js <page-url> <width> <out.svg> "<title>"
// Needs a local preview server (bundle exec jekyll serve) and Playwright with Chrome.
const { chromium } = require(process.env.PW);
const fs = require('fs');
const [url, width, out, title] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({executablePath:'/usr/bin/google-chrome'});
  const p = await b.newPage({viewport:{width:+width, height:900}});
  await p.goto(url); await p.waitForTimeout(300);
  const data = await p.evaluate(() => {
    const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    let gid = 0; const defs = [];
    const color = c => {
      const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
      const [r,g,b_,a] = m[1].split(',').map(s=>parseFloat(s));
      if (a === 0) return null;
      return {hex:'#'+[r,g,b_].map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''), a: a===undefined?1:a};
    };
    const fillAttr = (c, k='fill') => c ? `${k}="${c.hex}"${c.a<1?` ${k}-opacity="${c.a}"`:''}` : `${k}="none"`;
    function textLines(node, cs) {
      const out = []; const txt = node.textContent;
      const re = /[^\s-]+-?|-/g; let m; const words = [];
      while ((m = re.exec(txt))) {
        const r = document.createRange(); const end = m.index + m[0].length;
        r.setStart(node, m.index); r.setEnd(node, end);
        const rects = r.getClientRects(); if (!rects.length) continue;
        const rc = rects[0]; if (rc.width === 0) continue;
        words.push({t: txt.slice(m.index, end), x: rc.left, w: rc.width, top: rc.top, h: rc.height});
      }
      const lines = [];
      for (const w of words) {
        const L = lines.find(l => Math.abs(l.top - w.top) < 2);
        if (L) L.words.push(w); else lines.push({top: w.top, h: w.h, words: [w]});
      }
      const fs = parseFloat(cs.fontSize);
      const tt = cs.textTransform;
      for (const L of lines) {
        let s = ''; L.words.forEach((w,i)=>{ if(i>0){ const prev=L.words[i-1]; const gap = w.x - (prev.x+prev.w); s += gap > 1 ? ' ' : ''; } s += w.t; });
        if (tt === 'capitalize') s = s.replace(/\b\w/g, c=>c.toUpperCase());
        if (tt === 'uppercase') s = s.toUpperCase();
        const y = L.top + window.scrollY + (L.h - fs)/2 + fs*0.80;
        const c = color(cs.color);
        out.push(`<text x="${(L.words[0].x).toFixed(1)}" y="${y.toFixed(1)}" font-family="Inter" font-size="${fs}" font-weight="${cs.fontWeight}"${cs.fontStyle==='italic'?' font-style="italic"':''}${cs.textDecorationLine.includes('underline')?' text-decoration="underline"':''} ${fillAttr(c)}>${esc(s)}</text>`);
      }
      return out;
    }
    function nameOf(el) {
      let n = el.tagName.toLowerCase();
      if (el.className && typeof el.className === 'string') n += '.' + el.className.trim().split(/\s+/).join('.');
      const h = el.querySelector && el.querySelector('h1,h2');
      if (el.classList && el.classList.contains('game-card') && h) n = 'Card: ' + h.textContent.trim();
      return n.replace(/[^\w .:&-]/g,'').slice(0,60);
    }
    function walk(el) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || el.hidden) return '';
      if (['SCRIPT','STYLE','HEAD','OPTION'].includes(el.tagName)) return '';
      const r = el.getBoundingClientRect();
      const x = r.left + scrollX, y = r.top + scrollY, w = r.width, h = r.height;
      const parts = [];
      const bg = color(cs.backgroundColor);
      const bw = parseFloat(cs.borderTopWidth) || parseFloat(cs.borderBottomWidth) || 0;
      const bc = bw ? color(cs.borderTopColor) || color(cs.borderBottomColor) : null;
      const rad = Math.min(parseFloat(cs.borderTopLeftRadius)||0, h/2, w/2);
      let fill = fillAttr(bg);
      if (cs.backgroundImage.startsWith('linear-gradient')) {
        const cols = [...cs.backgroundImage.matchAll(/rgba?\([^)]+\)/g)].map(m=>color(m[0]).hex);
        const id = 'g' + (++gid);
        defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${cols[0]}"/><stop offset="1" stop-color="${cols[cols.length-1]}"/></linearGradient>`);
        fill = `fill="url(#${id})"`;
      }
      const sides = ['Top','Right','Bottom','Left'].map(s=>parseFloat(cs['border'+s+'Width'])||0);
      const allSides = sides.every(s=>s>0);
      if (w > 0 && h > 0 && (bg || fill.includes('url') || (bc && allSides))) {
        parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"${rad?` rx="${rad}"`:''} ${fill}${bc && allSides?` ${fillAttr(bc,'stroke')} stroke-width="${bw}"`:''}/>`);
      }
      if (bc && !allSides) { // single-side borders as lines
        if (sides[2]) parts.push(`<rect x="${x.toFixed(1)}" y="${(y+h-sides[2]).toFixed(1)}" width="${w.toFixed(1)}" height="${sides[2]}" ${fillAttr(color(cs.borderBottomColor))}/>`);
        if (sides[0]) parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${sides[0]}" ${fillAttr(color(cs.borderTopColor))}/>`);
        if (sides[3]) parts.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${sides[3]}" height="${h.toFixed(1)}" ${fillAttr(color(cs.borderLeftColor))}/>`);
      }
      if (el.tagName === 'LI' && cs.listStyleType === 'disc' && cs.display === 'list-item') {
        const fs = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || fs*1.6;
        parts.push(`<circle cx="${(x-11).toFixed(1)}" cy="${(y+lh/2).toFixed(1)}" r="2.5" ${fillAttr(color(cs.color))}/>`);
      }
      if (el.tagName === 'INPUT' || el.tagName === 'SELECT') {
        const t = el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : (el.value || el.placeholder);
        const c = el.value ? color(cs.color) : {hex:'#757575',a:1};
        const fs = parseFloat(cs.fontSize);
        parts.push(`<text x="${(x+parseFloat(cs.paddingLeft)+bw).toFixed(1)}" y="${(y+h/2+fs*0.35).toFixed(1)}" font-family="Inter" font-size="${fs}" ${fillAttr(c)}>${esc(t)}</text>`);
        if (el.tagName === 'SELECT') parts.push(`<path d="M${x+w-22} ${y+h/2-3} l5 5 l5 -5" fill="none" stroke="${color(cs.color).hex}" stroke-width="1.6"/>`);
      } else if (el.tagName === 'IMG') {
        parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#cfcac0"/><text x="${x+w/2}" y="${y+h/2}" text-anchor="middle" font-family="Inter" font-size="14" fill="#555">Image 4:3</text>`);
      } else {
        for (const ch of el.childNodes) {
          if (ch.nodeType === 3 && ch.textContent.trim()) parts.push(...textLines(ch, cs));
          else if (ch.nodeType === 1) parts.push(walk(ch));
        }
      }
      const inner = parts.filter(Boolean).join('\n');
      if (!inner) return '';
      return `<g id="${esc(nameOf(el))}">\n${inner}\n</g>`;
    }
    const body = walk(document.body);
    const H = Math.ceil(document.documentElement.scrollHeight);
    const pageBg = color(getComputedStyle(document.body).backgroundColor);
    return {body, defs: defs.join(''), H, bg: pageBg.hex};
  });
  const W = +width;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${data.H}" viewBox="0 0 ${W} ${data.H}">
<title>${title}</title>
<defs>${data.defs}</defs>
<rect id="Page background" width="${W}" height="${data.H}" fill="${data.bg}"/>
${data.body}
</svg>`;
  fs.writeFileSync(out, svg);
  await p.screenshot({path: out.replace(/\.svg$/, '-reference.png'), fullPage: true});
  await b.close();
})();
