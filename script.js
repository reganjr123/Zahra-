const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', ()=>{
  if(getComputedStyle(nav).display === 'none'){
    nav.style.display = 'flex';
    nav.style.position = 'absolute';
    nav.style.top = '60px';
    nav.style.right = '12px';
    nav.style.background = getComputedStyle(document.body).getPropertyValue('--card');
    nav.style.border = '1px solid var(--ring)';
    nav.style.borderRadius = '12px';
    nav.style.padding = '10px';
    nav.style.flexDirection = 'column';
    nav.style.gap = '10px';
  } else {
    nav.removeAttribute('style');
  }
});

const settings = document.getElementById('settings');
const settingsBtn = document.getElementById('settingsBtn');
const closeSettings = document.getElementById('closeSettings');
settingsBtn?.addEventListener('click', ()=> settings.hidden = false);
closeSettings?.addEventListener('click', ()=> settings.hidden = true);
settings?.addEventListener('click', e=>{ if(e.target === settings) settings.hidden = true; });

const themeSelect = document.getElementById('themeSelect');
// Persist theme
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.classList.toggle('dark', savedTheme === 'dark');
if(themeSelect) themeSelect.value = savedTheme;
themeSelect?.addEventListener('change', (e)=>{
  const t = e.target.value;
  localStorage.setItem('theme', t);
  document.documentElement.classList.toggle('dark', t === 'dark');
});
