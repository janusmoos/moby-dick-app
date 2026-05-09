import { CHARS, GLOSSARY } from './data.js';
import { getKey, setKey, callClaude } from './api.js';

const CHAPTER_MAX = 135;
const LS_CHAPTER = 'current_chapter';

const el = {
  chSlider: document.getElementById('ch-slider'),
  chInput: document.getElementById('ch-input'),
  peopleHint: document.getElementById('people-hint'),
  peopleList: document.getElementById('people-list'),
  chaptersList: document.getElementById('chapters-list'),
  glossarySearch: document.getElementById('glossary-search'),
  glossaryList: document.getElementById('glossary-list'),
  lookupForm: document.getElementById('lookup-form'),
  lookupWord: document.getElementById('lookup-word'),
  lookupQuote: document.getElementById('lookup-quote'),
  lookupSubmit: document.getElementById('lookup-submit'),
  lookupResult: document.getElementById('lookup-result'),
  btnSettings: document.getElementById('btn-settings'),
  settingsDialog: document.getElementById('settings-dialog'),
  apiKeyInput: document.getElementById('api-key-input'),
  settingsSave: document.getElementById('settings-save'),
  settingsCancel: document.getElementById('settings-cancel'),
};

const tabButtons = [...document.querySelectorAll('.tabs [role="tab"]')];
const tabPanels = {
  people: document.getElementById('panel-people'),
  chapters: document.getElementById('panel-chapters'),
  glossary: document.getElementById('panel-glossary'),
  lookup: document.getElementById('panel-lookup'),
};

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function clampChapter(n) {
  const x = Number.parseInt(String(n), 10);
  if (Number.isNaN(x)) return 1;
  return Math.min(CHAPTER_MAX, Math.max(1, x));
}

function loadChapter() {
  const raw = localStorage.getItem(LS_CHAPTER);
  return clampChapter(raw != null ? raw : 1);
}

let currentChapter = loadChapter();

function saveChapter() {
  localStorage.setItem(LS_CHAPTER, String(currentChapter));
}

function setChapterControls() {
  el.chSlider.value = String(currentChapter);
  el.chInput.value = String(currentChapter);
}

function syncChapterFromControls() {
  currentChapter = clampChapter(el.chSlider.value);
  el.chSlider.value = String(currentChapter);
  el.chInput.value = String(currentChapter);
  saveChapter();
  renderPeople();
  renderChapters();
}

function renderPeople() {
  const visible = CHARS.filter((c) => c.ch <= currentChapter);
  el.peopleHint.textContent = `${visible.length} personer introduceret t.o.m. kapitel ${currentChapter}`;
  if (visible.length === 0) {
    el.peopleList.innerHTML = '<p class="empty-state">Ingen personer i data til dette kapitel endnu.</p>';
    return;
  }
  el.peopleList.innerHTML = visible
    .map(
      (c) => `
    <article class="card">
      <h3><span aria-hidden="true">${c.em}</span> ${escapeHtml(c.name)}</h3>
      <div class="meta">${escapeHtml(c.role)} · første gang kap. ${c.ch}</div>
      <p>${escapeHtml(c.desc)}</p>
    </article>`,
    )
    .join('');
}

function renderChapters() {
  const frag = document.createDocumentFragment();
  for (let n = 1; n <= currentChapter; n++) {
    const det = document.createElement('details');
    det.className = 'chapter-item';
    det.dataset.chapter = String(n);
    const sum = document.createElement('summary');
    sum.textContent = `Kapitel ${n}`;
    const body = document.createElement('div');
    body.className = 'chapter-body';
    const cached = localStorage.getItem(`summary_ch_${n}`);
    if (cached) {
      body.innerHTML = `<p>${escapeHtml(cached)}</p>`;
    } else {
      body.innerHTML = '<p class="loading">Udvid for at hente resumé.</p>';
    }
    det.append(sum, body);
    frag.appendChild(det);
  }
  el.chaptersList.innerHTML = '';
  el.chaptersList.appendChild(frag);
}

function renderGlossary(filter) {
  const q = (filter || '').trim().toLowerCase();
  const rows = !q
    ? GLOSSARY
    : GLOSSARY.filter(
        (g) =>
          g.word.toLowerCase().includes(q) ||
          g.def.toLowerCase().includes(q),
      );
  if (rows.length === 0) {
    el.glossaryList.innerHTML = '<p class="empty-state">Ingen match.</p>';
    return;
  }
  el.glossaryList.innerHTML = rows
    .map(
      (g) => `
    <article class="card">
      <h3>${escapeHtml(g.word)}</h3>
      <p>${escapeHtml(g.def)}</p>
    </article>`,
    )
    .join('');
}

function lookupCacheKey(word) {
  const w = word.trim().toLowerCase().replace(/\s+/g, '_');
  return `lookup_${w.slice(0, 120)}`;
}

function openSettings(prefill = false) {
  if (prefill || getKey()) el.apiKeyInput.value = getKey();
  else el.apiKeyInput.value = '';
  el.settingsDialog.showModal();
}

function closeSettings() {
  el.settingsDialog.close();
}

function selectTab(id) {
  tabButtons.forEach((b) => {
    const on = b.dataset.tab === id;
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  Object.entries(tabPanels).forEach(([key, panel]) => {
    if (!panel) return;
    panel.hidden = key !== id;
  });
}

async function onChapterToggle(ev) {
  const det = ev.target;
  if (!(det instanceof HTMLDetailsElement) || !det.classList.contains('chapter-item')) return;
  if (!det.open) return;
  const n = Number(det.dataset.chapter);
  const key = `summary_ch_${n}`;
  const body = det.querySelector('.chapter-body');
  if (!body) return;
  const cached = localStorage.getItem(key);
  if (cached) {
    body.innerHTML = `<p>${escapeHtml(cached)}</p>`;
    return;
  }
  body.innerHTML = '<p class="loading">Henter…</p>';
  try {
    const text = await callClaude(
      'You are a Moby Dick literary guide. Write a spoiler-free summary of the given chapter only — never reference events from later chapters. Reply in Danish. Max 3 sentences.',
      `Summarize chapter ${n} of Moby Dick by Herman Melville. No spoilers from later chapters.`,
    );
    localStorage.setItem(key, text);
    body.innerHTML = `<p>${escapeHtml(text)}</p>`;
  } catch (err) {
    if (err.message === 'NO_KEY') {
      body.innerHTML =
        '<p class="err">Ingen API-nøgle. Åbn ⚙️ Indstillinger og indtast din Anthropic-nøgle.</p>';
    } else {
      body.innerHTML = `<p class="err">${escapeHtml(err.message)}</p>`;
    }
  }
}

el.chSlider.addEventListener('input', () => {
  currentChapter = clampChapter(el.chSlider.value);
  el.chInput.value = String(currentChapter);
  saveChapter();
  renderPeople();
  renderChapters();
});

el.chInput.addEventListener('change', () => {
  currentChapter = clampChapter(el.chInput.value);
  setChapterControls();
  saveChapter();
  renderPeople();
  renderChapters();
});

tabButtons.forEach((b) => {
  b.addEventListener('click', () => selectTab(b.dataset.tab));
});

el.chaptersList.addEventListener('toggle', onChapterToggle, true);

el.glossarySearch.addEventListener('input', () => {
  renderGlossary(el.glossarySearch.value);
});

el.btnSettings.addEventListener('click', () => openSettings(true));

el.settingsSave.addEventListener('click', () => {
  setKey(el.apiKeyInput.value);
  closeSettings();
});

el.settingsCancel.addEventListener('click', () => closeSettings());

el.lookupForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const word = el.lookupWord.value.trim();
  if (!word) return;
  const quote = el.lookupQuote.value.trim();
  const ckey = lookupCacheKey(word);
  const cached = localStorage.getItem(ckey);
  if (cached) {
    el.lookupResult.hidden = false;
    el.lookupResult.innerHTML = `<h3>${escapeHtml(word)}</h3><p>${escapeHtml(cached)}</p><p class="meta">Fra cache</p>`;
    return;
  }
  el.lookupSubmit.disabled = true;
  el.lookupResult.hidden = false;
  el.lookupResult.innerHTML = '<p class="loading">Henter…</p>';
  const userMsg = quote
    ? `Explain the word "${word}" as Melville used it in Moby Dick.\n\nContext from the text: "${quote}"`
    : `Explain the word "${word}" as Melville used it in Moby Dick.`;
  try {
    const text = await callClaude(
      'You are a Moby Dick and 19th-century maritime expert. Explain the given word as Melville used it: its meaning, nautical or archaic nuance, and how it functions in his prose. Reply in Danish, plain text only.',
      userMsg,
    );
    localStorage.setItem(ckey, text);
    el.lookupResult.innerHTML = `<h3>${escapeHtml(word)}</h3><p>${escapeHtml(text)}</p>`;
  } catch (err) {
    if (err.message === 'NO_KEY') {
      el.lookupResult.innerHTML =
        '<p class="err">Ingen API-nøgle. Åbn ⚙️ Indstillinger og indtast din Anthropic-nøgle.</p>';
      openSettings(false);
    } else {
      el.lookupResult.innerHTML = `<p class="err">${escapeHtml(err.message)}</p>`;
    }
  } finally {
    el.lookupSubmit.disabled = false;
  }
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
}

setChapterControls();
renderPeople();
renderChapters();
renderGlossary('');

if (!getKey()) {
  openSettings(false);
}
