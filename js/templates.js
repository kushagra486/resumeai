/* js/templates.js — Template thumbnails & resume HTML builder */

let selectedTemplate = 0;

/* ── Render template picker ── */
function renderTemplates() {
  const grid = document.getElementById('tmplGrid');
  if (!grid) return;

  grid.innerHTML = TEMPLATES.map((t, i) => {
    const acc = t.accent;
    return `
      <div class="tmpl-card-wrap" onclick="selectTemplate(${i})">
        <div class="tmpl-thumb ${selectedTemplate === i ? 'selected' : ''}" id="tmpl-thumb-${i}">
          <div style="height:7px;background:${acc}"></div>
          <div style="flex:1;padding:5px 4px;background:#fff">
            <div style="height:5px;background:#111;border-radius:2px;margin-bottom:3px;width:65%"></div>
            <div style="height:2px;background:${acc};border-radius:1px;margin-bottom:3px;width:45%"></div>
            <div style="height:1.5px;background:#ddd;border-radius:1px;margin-bottom:2px"></div>
            <div style="height:1.5px;background:#ddd;border-radius:1px;margin-bottom:2px;width:80%"></div>
            <div style="height:1.5px;background:#eee;border-radius:1px;margin-bottom:4px;width:55%"></div>
            <div style="height:2px;background:${acc};opacity:.3;border-radius:1px;margin-bottom:2px;width:35%"></div>
            <div style="height:1.5px;background:#ddd;border-radius:1px;margin-bottom:2px"></div>
            <div style="height:1.5px;background:#ddd;border-radius:1px;width:70%"></div>
          </div>
        </div>
        <div class="tmpl-name">${t.name}</div>
      </div>`;
  }).join('');
}

function selectTemplate(i) {
  selectedTemplate = i;
  document.querySelectorAll('.tmpl-thumb').forEach((el, idx) => {
    el.classList.toggle('selected', idx === i);
  });
}

/* ════════════════════════════════
   RESUME HTML GENERATOR
════════════════════════════════ */

function buildResumeHTML(d, preview = false) {
  const acc     = d.accent || TEMPLATES[d.tmpl || 0].accent;
  const tmpl    = TEMPLATES[d.tmpl || 0].style;
  const fs      = d.fontStyle || 'sans';
  const fontFam = fs === 'serif'  ? "Georgia,'Times New Roman',serif"
                : fs === 'modern' ? "'Space Grotesk','Segoe UI',sans-serif"
                :                   "'Instrument Sans','Segoe UI',sans-serif";
  const sz      = preview ? '11px' : '12px';
  const h1sz    = preview ? '1.4rem' : '2rem';

  let html = `<div style="font-family:${fontFam};font-size:${sz};color:#111;line-height:1.65;max-width:780px;margin:0 auto;padding:${preview ? '1.5rem' : '2.5rem 2rem'}">`;

  /* ── Header ── */
  const contactLine = [d.email, d.phone, d.loc, d.github ? 'github.com/' + d.github : '', d.li, d.web]
    .filter(Boolean).join('  ·  ');

  if (tmpl === 'classic' || tmpl === 'executive') {
    html += `
      <div style="border-bottom:3px solid ${acc};padding-bottom:.8rem;margin-bottom:1rem">
        <h1 style="font-size:${h1sz};font-weight:700;color:#111;margin-bottom:.15rem">${escHtml(d.name)}</h1>
        <div style="font-size:${preview?'12px':'14px'};color:${acc};font-weight:600;margin-bottom:.35rem">${escHtml(d.title)}</div>
        <div style="font-size:10px;color:#555">${escHtml(contactLine)}</div>
      </div>`;

  } else if (tmpl === 'modern') {
    const initials = d.name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
    html += `
      <div style="display:flex;align-items:flex-start;gap:1rem;margin-bottom:1rem">
        <div style="width:46px;height:46px;border-radius:50%;background:${acc};display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;color:#fff;flex-shrink:0">${initials}</div>
        <div style="flex:1">
          <h1 style="font-size:1.25rem;font-weight:700;color:#111;margin-bottom:.1rem">${escHtml(d.name)}</h1>
          <div style="font-size:12px;color:${acc};font-weight:600;margin-bottom:.25rem">${escHtml(d.title)}</div>
          <div style="font-size:10px;color:#666">${escHtml(contactLine)}</div>
        </div>
      </div>`;

  } else if (tmpl === 'minimal') {
    html += `
      <div style="margin-bottom:1rem">
        <h1 style="font-size:1.6rem;font-weight:700;letter-spacing:-.02em;color:#111">${escHtml(d.name)}</h1>
        <div style="font-size:11px;color:#888;margin:.2rem 0">${escHtml(d.title)}</div>
        <div style="font-size:10px;color:#aaa">${escHtml(contactLine)}</div>
        <div style="height:1px;background:#e5e5e5;margin:.7rem 0"></div>
      </div>`;

  } else if (tmpl === 'tech') {
    html += `
      <div style="background:#111;color:#fff;padding:.8rem 1rem;border-radius:6px;margin-bottom:1rem;display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:.5rem">
        <div>
          <h1 style="font-size:1.25rem;font-weight:700;color:#fff;margin-bottom:.1rem;font-family:monospace">${escHtml(d.name)}</h1>
          <div style="font-size:11px;color:${acc};font-weight:600">${escHtml(d.title)}</div>
        </div>
        <div style="font-size:10px;color:#aaa;text-align:right;font-family:monospace;line-height:1.7">
          ${[d.email, d.phone, d.github ? 'github/' + d.github : '', d.loc].filter(Boolean).join('<br>')}
        </div>
      </div>`;
  }

  /* ── Section helper ── */
  const sec = (title, content) => `
    <div style="margin-bottom:.9rem">
      <div style="font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${tmpl==='tech'?'#fff':acc};border-bottom:1px solid ${tmpl==='tech'?'#333':acc+'44'};padding-bottom:.2rem;margin-bottom:.5rem">${title}</div>
      ${content}
    </div>`;

  /* ── Sections ── */
  if (d.summary) {
    html += sec('Professional Summary',
      `<div style="font-size:${preview?'10px':'12px'};color:#333;line-height:1.7">${escHtml(d.summary)}</div>`);
  }

  if (d.exps.length) {
    html += sec('Experience', d.exps.map(e => `
      <div style="margin-bottom:.55rem">
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.2rem">
          <div style="font-weight:600;font-size:${preview?'11px':'13px'};color:#111">
            ${escHtml(e.role || 'Role')}
            <span style="color:#555;font-weight:400"> — ${escHtml(e.company || 'Company')}</span>
            <span style="font-size:10px;color:#999;font-weight:400"> · ${escHtml(e.type || '')}</span>
          </div>
          <div style="font-size:9px;color:#999">
            ${e.start || ''}${e.end ? ' – ' + e.end : ''}${e.current ? ' – Present' : ''}
          </div>
        </div>
        ${e.bullets ? `<ul style="padding-left:1.1rem;margin:.25rem 0;font-size:${preview?'10px':'12px'};color:#333">
          ${e.bullets.split('\n').filter(Boolean).map(b => `<li style="margin-bottom:2px">${escHtml(b)}</li>`).join('')}
        </ul>` : ''}
      </div>`).join(''));
  }

  if (d.projects.length) {
    html += sec('Projects', d.projects.map(p => `
      <div style="margin-bottom:.5rem">
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:.2rem">
          <div style="font-weight:600;font-size:${preview?'11px':'13px'};color:#111">
            ${escHtml(p.name)}
            ${p.tech ? `<span style="font-weight:400;font-size:9px;color:#888"> (${escHtml(p.tech)})</span>` : ''}
          </div>
          ${p.link ? `<span style="font-size:9px;color:${acc}">${escHtml(p.link.replace(/^https?:\/\//, '').substring(0, 50))}</span>` : ''}
        </div>
        ${p.desc ? `<div style="font-size:${preview?'10px':'12px'};color:#555;line-height:1.5;margin-top:1px">${escHtml(p.desc)}${p.stars ? ` · &#9733; ${p.stars} stars` : ''}</div>` : ''}
      </div>`).join(''));
  }

  if (d.skills.length) {
    html += sec('Technical Skills',
      `<div style="display:flex;flex-wrap:wrap;gap:.3rem">
        ${d.skills.map(s => `<span style="background:${acc}18;border:1px solid ${acc}33;color:${acc};font-size:${preview?'9px':'10px'};padding:2px 8px;border-radius:12px">${escHtml(s)}</span>`).join('')}
      </div>`);
  }

  if (d.uni)     html += sec('Education',        `<div style="font-size:${preview?'10px':'12px'};color:#333;white-space:pre-wrap">${escHtml(d.uni)}</div>`);
  if (d.certs)   html += sec('Certifications',   `<div style="font-size:${preview?'10px':'12px'};color:#333;white-space:pre-wrap">${escHtml(d.certs)}</div>`);
  if (d.achieve) html += sec('Achievements',     `<div style="font-size:${preview?'10px':'12px'};color:#333;white-space:pre-wrap">${escHtml(d.achieve)}</div>`);
  if (d.langs)   html += sec('Languages',        `<div style="font-size:${preview?'10px':'12px'};color:#333">${escHtml(d.langs)}</div>`);

  html += '</div>';
  return html;
}

function buildPreview() {
  const d = collectData();
  document.getElementById('previewInner').innerHTML = buildResumeHTML(d, true);
}

function downloadResume() {
  const d    = collectData();
  const body = buildResumeHTML(d, false);
  const acc  = d.accent;

  const full = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escHtml(d.name)} — Resume</title>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#f4f4f4;padding:2rem;font-family:'Instrument Sans',sans-serif}
  @media print{body{background:#fff;padding:0}}
</style>
</head>
<body>${body}</body>
</html>`;

  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([full], { type: 'text/html' }));
  a.download = `${d.name.toLowerCase().replace(/\s+/g, '-')}-resume.html`;
  a.click();
}
