/* js/github.js — GitHub API fetching & repo UI */

let ghData = null;
let selectedRepoIds = [];

async function fetchGH() {
  const username = document.getElementById('ghUser').value.trim();
  if (!username) { showStatus('ghStatus', 'Please enter a GitHub username.', 'err'); return; }

  const btn = document.getElementById('fetchBtn');
  btn.disabled = true;
  btn.textContent = 'Fetching...';
  showStatus('ghStatus', 'Connecting to GitHub API...', 'ld');

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`),
      fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=20`)
    ]);

    if (!profileRes.ok) throw new Error(`User "${username}" not found on GitHub.`);

    const profile = await profileRes.json();
    const repos   = await reposRes.json();
    ghData = { profile, repos };

    /* Auto-fill empty fields */
    if (profile.name     && !document.getElementById('iName').value)    document.getElementById('iName').value    = profile.name;
    if (profile.bio      && !document.getElementById('iSummary').value) document.getElementById('iSummary').value = profile.bio;
    if (profile.location && !document.getElementById('iLoc').value)     document.getElementById('iLoc').value     = profile.location;
    if (profile.blog     && !document.getElementById('iWeb').value)     document.getElementById('iWeb').value     = profile.blog;

    /* Auto-detect languages → add as skills */
    const langs = [...new Set(repos.filter(r => r.language).map(r => r.language))];
    langs.forEach(l => { if (!skills.includes(l)) skills.push(l); });
    renderSkillTags();
    renderSuggestions();

    const msg = `Fetched ${profile.public_repos} repos · ${profile.followers} followers · Languages: ${langs.join(', ') || 'none detected'}`;
    showStatus('ghStatus', msg, 'ok');
    renderRepos(repos);

  } catch (err) {
    showStatus('ghStatus', 'Error: ' + err.message, 'err');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Fetch';
  }
}

function renderRepos(repos) {
  const nonFork = repos.filter(r => !r.fork).slice(0, 10);
  selectedRepoIds = nonFork.slice(0, 4).map(r => r.id);

  const grid = nonFork.map(r => `
    <div class="repo-card ${selectedRepoIds.includes(r.id) ? 'selected' : ''}"
         id="repo-${r.id}"
         onclick="toggleRepo(${r.id})">
      <div class="repo-name">${escHtml(r.name)}</div>
      <div class="repo-desc">${escHtml((r.description || 'No description').substring(0, 80))}</div>
      <div class="repo-meta">
        ${r.language ? `<span class="repo-lang">${escHtml(r.language)}</span>` : ''}
        <span>&#9733; ${r.stargazers_count}</span>
        <span>&#x2442; ${r.forks_count}</span>
      </div>
    </div>`).join('');

  document.getElementById('repoArea').innerHTML = `
    <p class="hint-text" style="margin:.6rem 0 .4rem">Select projects to feature (click to toggle):</p>
    <div class="repo-grid">${grid}</div>`;
}

function toggleRepo(id) {
  const el = document.getElementById('repo-' + id);
  if (!el) return;
  if (selectedRepoIds.includes(id)) {
    selectedRepoIds = selectedRepoIds.filter(r => r !== id);
    el.classList.remove('selected');
  } else {
    selectedRepoIds.push(id);
    el.classList.add('selected');
  }
}

function getSelectedRepos() {
  if (!ghData) return [];
  return ghData.repos
    .filter(r => selectedRepoIds.includes(r.id))
    .map(r => ({
      name:  r.name,
      desc:  r.description || '',
      tech:  r.language    || '',
      link:  r.html_url,
      stars: r.stargazers_count
    }));
}

/* ── Helpers ── */
function showStatus(id, msg, type) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = `<div class="status-box sb-${type}">${escHtml(msg)}</div>`;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
