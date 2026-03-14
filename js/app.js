/* js/app.js — Tab navigation, mobile menu, init */

const TAB_ORDER = ['info', 'exp', 'skills', 'template', 'preview', 'ats'];

function switchTab(name) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));

  const section = document.getElementById('tab-' + name);
  const btn     = document.querySelector(`.nav-tab[data-tab="${name}"]`);
  if (section) section.classList.add('active');
  if (btn)     btn.classList.add('active');

  /* Side effects when entering certain tabs */
  if (name === 'template') renderTemplates();
  if (name === 'skills')   { renderSuggestions(); renderCatSkills(); }
  if (name === 'preview')  buildPreview();

  /* Close mobile menu */
  document.getElementById('navTabs')?.classList.remove('open');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Wire nav tabs */
document.querySelectorAll('.nav-tab').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

/* Mobile menu toggle */
document.getElementById('menuToggle')?.addEventListener('click', () => {
  document.getElementById('navTabs')?.classList.toggle('open');
});

/* Init */
(function init() {
  renderTemplates();
  renderExps();
  renderProjs();
  renderSkillTags();
  renderSuggestions();
})();
