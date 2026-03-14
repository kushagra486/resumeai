/* js/builder.js — Experience, Projects, Skills state & rendering */

/* ── State ── */
let skills  = [];
let exps    = [];
let projs   = [];
let expIdCt = 0;
let projIdCt = 0;

/* ════════════════════════════════
   SKILLS
════════════════════════════════ */

function onDegreeChange() {
  renderSuggestions();
  renderCatSkills();
}

function renderSuggestions() {
  const deg = document.getElementById('iDegree')?.value || '';
  const pool = FIELD_SKILLS[deg] || FIELD_SKILLS.other;
  const remaining = pool.filter(s => !skills.includes(s)).slice(0, 14);
  const wrap = document.getElementById('sugWrap');
  if (!wrap) return;
  wrap.innerHTML = remaining.map(s =>
    `<span class="sug" onclick="addSkill('${escHtml(s)}')">${escHtml(s)}</span>`
  ).join('');
}

function addSkillFromInput() {
  const inp = document.getElementById('skillIn');
  addSkill(inp.value);
  inp.value = '';
  inp.focus();
}

function addSkill(val) {
  if (!val || !val.trim()) return;
  const v = val.trim();
  if (!skills.includes(v)) {
    skills.push(v);
    renderSkillTags();
    renderSuggestions();
    renderCatSkills();
  }
}

function removeSkill(val) {
  skills = skills.filter(s => s !== val);
  renderSkillTags();
  renderSuggestions();
  renderCatSkills();
}

function renderSkillTags() {
  const wrap = document.getElementById('skillTags');
  if (!wrap) return;
  wrap.innerHTML = skills.map(s =>
    `<span class="tag">${escHtml(s)}<span class="tag-x" onclick="removeSkill('${escHtml(s)}')">&#215;</span></span>`
  ).join('');
}

function renderCatSkills() {
  const el = document.getElementById('catSkills');
  if (!el) return;
  if (!skills.length) { el.innerHTML = '<p class="empty-msg">Add skills above to see categories.</p>'; return; }

  const deg  = document.getElementById('iDegree')?.value || '';
  const core = FIELD_SKILLS[deg] || [];

  const cats = {
    'Core / Technical':     skills.filter(s => core.includes(s)),
    'Tools &amp; Frameworks': skills.filter(s => TOOL_SKILLS.has(s) && !core.includes(s)),
    'Other':                skills.filter(s => !core.includes(s) && !TOOL_SKILLS.has(s))
  };

  el.innerHTML = Object.entries(cats)
    .filter(([, v]) => v.length > 0)
    .map(([k, v]) => `
      <div style="margin-bottom:.7rem">
        <div class="hint-text" style="margin-bottom:.3rem;text-transform:uppercase;letter-spacing:.06em">${k}</div>
        <div class="tags-wrap">${v.map(s => `<span class="tag">${escHtml(s)}</span>`).join('')}</div>
      </div>`).join('');
}

/* ════════════════════════════════
   EXPERIENCE
════════════════════════════════ */

function addExp() {
  expIdCt++;
  exps.push({ id: expIdCt, role: '', company: '', type: 'Internship', start: '', end: '', current: false, bullets: '' });
  renderExps();
}

function removeExp(id) {
  exps = exps.filter(e => e.id !== id);
  renderExps();
}

function updateExp(id, key, value) {
  const e = exps.find(x => x.id === id);
  if (e) {
    e[key] = value;
    if (key === 'current') {
      const endInput = document.getElementById(`exp-end-${id}`);
      if (endInput) endInput.disabled = value;
    }
  }
}

function renderExps() {
  const el = document.getElementById('expList');
  if (!el) return;
  if (!exps.length) { el.innerHTML = '<p class="empty-msg">No experience added yet. Click "+ Add" to start.</p>'; return; }

  el.innerHTML = exps.map(e => `
    <div class="exp-card">
      <button class="btn btn-r btn-sm exp-del" onclick="removeExp(${e.id})">&#215;</button>
      <div class="row3" style="margin-bottom:.5rem">
        <div class="field">
          <label>Job Title</label>
          <input value="${escHtml(e.role)}" onchange="updateExp(${e.id},'role',this.value)" placeholder="Software Intern" />
        </div>
        <div class="field">
          <label>Company / Organisation</label>
          <input value="${escHtml(e.company)}" onchange="updateExp(${e.id},'company',this.value)" placeholder="ABC Technologies" />
        </div>
        <div class="field">
          <label>Employment Type</label>
          <select onchange="updateExp(${e.id},'type',this.value)">
            ${['Full-time','Internship','Freelance','Part-time','Contract'].map(t =>
              `<option ${e.type===t?'selected':''}>${t}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="row3" style="margin-bottom:.5rem">
        <div class="field">
          <label>Start (Month/Year)</label>
          <input type="month" value="${e.start}" onchange="updateExp(${e.id},'start',this.value)" />
        </div>
        <div class="field">
          <label>End (Month/Year)</label>
          <input type="month" id="exp-end-${e.id}" value="${e.end}" ${e.current?'disabled':''} onchange="updateExp(${e.id},'end',this.value)" />
        </div>
        <div class="field" style="justify-content:flex-end;padding-top:18px">
          <label style="flex-direction:row;display:flex;align-items:center;gap:.4rem;cursor:pointer;text-transform:none;font-size:12px;letter-spacing:0">
            <input type="checkbox" ${e.current?'checked':''} onchange="updateExp(${e.id},'current',this.checked)">
            Currently here
          </label>
        </div>
      </div>
      <div class="field">
        <label>Key responsibilities / achievements — one per line, start with action verbs</label>
        <textarea onchange="updateExp(${e.id},'bullets',this.value)"
          placeholder="Built REST APIs using FastAPI serving 10k+ requests/day&#10;Reduced page load time by 40% via lazy loading&#10;Led a team of 3 interns to ship feature on deadline"
        >${escHtml(e.bullets)}</textarea>
      </div>
    </div>`).join('');
}

/* ════════════════════════════════
   PROJECTS
════════════════════════════════ */

function addProj() {
  projIdCt++;
  projs.push({ id: projIdCt, name: '', desc: '', tech: '', link: '', stars: '' });
  renderProjs();
}

function removeProj(id) {
  projs = projs.filter(p => p.id !== id);
  renderProjs();
}

function updateProj(id, key, value) {
  const p = projs.find(x => x.id === id);
  if (p) p[key] = value;
}

function renderProjs() {
  const el = document.getElementById('projList');
  if (!el) return;
  if (!projs.length) { el.innerHTML = '<p class="empty-msg">No projects added. Import from GitHub or click "+ Add".</p>'; return; }

  el.innerHTML = projs.map(p => `
    <div class="exp-card">
      <button class="btn btn-r btn-sm exp-del" onclick="removeProj(${p.id})">&#215;</button>
      <div class="row2" style="margin-bottom:.5rem">
        <div class="field">
          <label>Project Name</label>
          <input value="${escHtml(p.name)}" onchange="updateProj(${p.id},'name',this.value)" placeholder="AI Portfolio Builder" />
        </div>
        <div class="field">
          <label>Tech Stack</label>
          <input value="${escHtml(p.tech)}" onchange="updateProj(${p.id},'tech',this.value)" placeholder="React, FastAPI, Hugging Face" />
        </div>
      </div>
      <div class="row2">
        <div class="field">
          <label>Description (what it does, impact, metrics)</label>
          <textarea onchange="updateProj(${p.id},'desc',this.value)"
            placeholder="Describe what you built, the problem it solves, and any metrics..."
          >${escHtml(p.desc)}</textarea>
        </div>
        <div class="field">
          <label>GitHub / Live URL</label>
          <input value="${escHtml(p.link)}" onchange="updateProj(${p.id},'link',this.value)" placeholder="github.com/user/repo" />
        </div>
      </div>
    </div>`).join('');
}

/* ════════════════════════════════
   DATA COLLECTOR
════════════════════════════════ */

function collectData() {
  const ghProjects = getSelectedRepos();
  return {
    name:    document.getElementById('iName').value    || 'Your Name',
    title:   document.getElementById('iTitle').value   || 'Developer',
    email:   document.getElementById('iEmail').value   || '',
    phone:   document.getElementById('iPhone').value   || '',
    loc:     document.getElementById('iLoc').value     || '',
    li:      document.getElementById('iLI').value      || '',
    web:     document.getElementById('iWeb').value     || '',
    uni:     document.getElementById('iUni').value     || '',
    summary: document.getElementById('iSummary').value || '',
    certs:   document.getElementById('iCerts').value   || '',
    achieve: document.getElementById('iAchieve').value || '',
    langs:   document.getElementById('iLangs').value   || '',
    github:  document.getElementById('ghUser').value   || '',
    accent:  document.getElementById('accentColor')?.value || '#1a56db',
    fontStyle: document.getElementById('fontStyle')?.value || 'sans',
    skills,
    exps,
    projects: [...projs, ...ghProjects],
    tmpl:    selectedTemplate
  };
}
