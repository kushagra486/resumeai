/* js/ats.js — ATS scoring & JD keyword matching */

function runATS() {
  const d = collectData();

  const checks = [
    { name: 'Contact information',       score: 0, max: 15, tip: '' },
    { name: 'Professional summary',      score: 0, max: 10, tip: '' },
    { name: 'Work experience',           score: 0, max: 20, tip: '' },
    { name: 'Skills section',            score: 0, max: 20, tip: '' },
    { name: 'Education',                 score: 0, max: 10, tip: '' },
    { name: 'Projects',                  score: 0, max: 10, tip: '' },
    { name: 'Action verbs in bullets',   score: 0, max: 10, tip: '' },
    { name: 'Certifications / Achievements', score: 0, max: 5, tip: '' },
  ];

  /* Contact */
  if (d.email)  checks[0].score += 5;
  if (d.phone)  checks[0].score += 4;
  if (d.loc)    checks[0].score += 3;
  if (d.github || d.li) checks[0].score += 3;
  checks[0].tip = checks[0].score < 15
    ? 'Add phone number, location, and LinkedIn URL to maximise contact score.'
    : 'All key contact fields present.';

  /* Summary */
  if (d.summary) {
    const wc = d.summary.trim().split(/\s+/).length;
    checks[1].score = wc >= 30 ? 10 : wc >= 15 ? 7 : wc >= 5 ? 4 : 2;
    checks[1].tip   = wc < 30
      ? `Your summary is ${wc} words. Aim for 30–50 words (2-3 sentences) with role-relevant keywords.`
      : 'Good summary length.';
  } else {
    checks[1].tip = 'No professional summary — this is one of the first things ATS scans.';
  }

  /* Experience */
  if (d.exps.length) {
    checks[2].score = Math.min(16, d.exps.length * 7);
    const hasBullets = d.exps.some(e => e.bullets.trim().length > 40);
    if (hasBullets) checks[2].score = Math.min(20, checks[2].score + 4);
    checks[2].tip = hasBullets
      ? 'Good — experience entries have detailed bullet points.'
      : 'Add bullet points with quantifiable metrics (%, numbers, timelines).';
  } else {
    checks[2].tip = 'No experience added. Even short internships or freelance work counts.';
  }

  /* Skills */
  if (d.skills.length) {
    checks[3].score = Math.min(20, d.skills.length * 2);
    checks[3].tip   = d.skills.length < 6
      ? 'Add at least 8–12 skills. ATS scans for keyword density.'
      : 'Good skills list. Match keywords from target job descriptions.';
  } else {
    checks[3].tip = 'Skills section is empty — critical for ATS keyword matching.';
  }

  /* Education */
  if (d.uni) { checks[4].score = 10; checks[4].tip = 'Education section present.'; }
  else checks[4].tip = 'Add your education details including degree, field, and year.';

  /* Projects */
  if (d.projects.length) {
    checks[5].score = Math.min(10, d.projects.length * 3);
    checks[5].tip   = d.projects.length < 2
      ? 'Add at least 2–3 projects with descriptions and tech stacks.'
      : 'Good number of projects.';
  } else {
    checks[5].tip = 'No projects listed — add GitHub repos or personal projects.';
  }

  /* Action verbs */
  const allBullets = d.exps.map(e => e.bullets).join(' ').toLowerCase();
  const foundVerbs = ACTION_VERBS.filter(v => allBullets.includes(v));
  checks[6].score = Math.min(10, foundVerbs.length * 2);
  checks[6].tip   = foundVerbs.length < 3
    ? `Use strong action verbs: ${ACTION_VERBS.slice(0, 7).join(', ')}...`
    : `${foundVerbs.length} action verbs found — keep it up!`;

  /* Certs / Achievements */
  if (d.certs || d.achieve) { checks[7].score = 5; checks[7].tip = 'Certifications or achievements present.'; }
  else checks[7].tip = 'Add certifications or notable achievements to differentiate yourself.';

  /* Totals */
  const total = checks.reduce((s, c) => s + c.score, 0);
  const maxT  = checks.reduce((s, c) => s + c.max, 0);
  const pct   = Math.round(total / maxT * 100);
  const grade = pct >= 85 ? 'Excellent' : pct >= 70 ? 'Good' : pct >= 50 ? 'Fair' : 'Needs Work';
  const gColor = pct >= 85 ? '#4ade80' : pct >= 70 ? '#fbbf24' : pct >= 50 ? '#f97316' : '#f87171';

  document.getElementById('atsResult').innerHTML = `
    <div class="score-big" style="color:${gColor}">${pct}<span style="font-size:1.2rem;color:var(--mt)">%</span></div>
    <div class="score-grade" style="color:${gColor}">ATS Score: ${grade}</div>
    <div class="ats-wrap">
      ${checks.map(c => {
        const p   = Math.round(c.score / c.max * 100);
        const col = p >= 80 ? '#4ade80' : p >= 50 ? '#fbbf24' : '#f87171';
        return `
          <div class="ats-item">
            <div class="ats-label">
              <span>${c.name}</span>
              <span style="color:${col}">${c.score}/${c.max}</span>
            </div>
            <div class="ats-bar-bg"><div class="ats-bar" style="width:${p}%;background:${col}"></div></div>
            <div class="ats-tip">${c.tip}</div>
          </div>`;
      }).join('')}
    </div>`;
}

function matchJD() {
  const jd = document.getElementById('jdText').value.toLowerCase().trim();
  if (!jd) {
    document.getElementById('jdResult').innerHTML = '<p class="hint-text" style="margin-top:.5rem">Paste a job description first.</p>';
    return;
  }

  const d = collectData();
  const matching = d.skills.filter(s => jd.includes(s.toLowerCase()));
  const missing  = d.skills.filter(s => !jd.includes(s.toLowerCase()));
  const toAdd    = ATS_KEYWORDS.filter(k => jd.includes(k) && !d.skills.some(s => s.toLowerCase().includes(k)));

  const pct   = d.skills.length ? Math.round(matching.length / d.skills.length * 100) : 0;
  const col   = pct >= 60 ? '#4ade80' : pct >= 35 ? '#fbbf24' : '#f87171';
  const grade = pct >= 60 ? 'Strong Match' : pct >= 35 ? 'Partial Match' : 'Low Match';

  document.getElementById('jdResult').innerHTML = `
    <div style="margin-top:.8rem">
      <div style="font-size:2rem;font-weight:700;color:${col};font-family:var(--font-display);text-align:center;margin-bottom:.2rem">${pct}%</div>
      <div style="font-size:12px;font-family:var(--font-mono);color:${col};text-align:center;margin-bottom:.7rem">${grade}</div>
      ${matching.length ? `
        <div class="hint-text" style="margin-bottom:.3rem;color:var(--grn)">
          Matching skills (${matching.length}): ${matching.join(', ')}
        </div>` : ''}
      ${toAdd.length ? `
        <div class="hint-text" style="margin-bottom:.3rem;color:var(--acc2)">
          Add these to your skills: ${toAdd.join(', ')}
        </div>` : ''}
      <div class="hint-text">
        Tip: Tailor your summary to echo exact keywords from the job description for higher ATS ranking.
      </div>
    </div>`;
}

/* ── AI Enhancement ── */
async function generateAI() {
  const d = collectData();
  const wrap = document.getElementById('aiOutWrap');
  const out  = document.getElementById('aiOut');
  wrap.style.display = 'block';
  out.textContent = 'Enhancing with AI — please wait...';

  const prompt = `You are a professional resume writer specialising in ATS optimisation.

Candidate info:
Name: ${d.name} | Role: ${d.title} | Field: ${document.getElementById('iDegree')?.selectedOptions[0]?.text || ''}
Skills: ${d.skills.join(', ')}
Summary: ${d.summary}
Experience: ${d.exps.map(e => `${e.role} @ ${e.company}: ${e.bullets}`).join(' | ')}
Projects: ${d.projects.map(p => `${p.name}: ${p.desc}`).join(' | ')}
Education: ${d.uni} | Certs: ${d.certs} | Achievements: ${d.achieve}

Write:
1. ENHANCED SUMMARY — 2-3 punchy sentences, role-specific keywords, no clichés like "passionate" or "results-driven"
2. IMPROVED BULLETS — For each experience entry, rewrite bullets with strong action verbs + quantifiable metrics
3. TOP 3 ATS TIPS — Specific to this person's profile
4. MISSING KEYWORDS — Important terms they should add based on their field

Keep it concrete, specific, and human-sounding.`;

  try {
    const res  = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const data = await res.json();
    out.textContent = data.content?.map(c => c.text || '').join('') || 'No response received.';
  } catch (err) {
    out.textContent = 'AI enhancement failed (' + err.message + '). Your resume data is complete — download it directly.';
  }
}
