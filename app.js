import { CHARS, GLOSSARY } from './data.js';
import { CHAPTER_SUMMARIES } from './summaries.js';
import { RESOURCE_SECTIONS } from './resources.js';

const CHAPTER_MAX = 135;
const LS_CHAPTER = 'current_chapter';
const WC_SPRITE = 'icons/woodcut-icons.svg';

/** @param {string} id symbol id uden # */
function wcUse(id, className = 'wc-svg wc-inline') {
  return `<svg class="${className}" aria-hidden="true" focusable="false" width="16" height="16"><use href="${WC_SPRITE}#${id}"/></svg>`;
}

/** @type {Map<number, { n: number, title: string, excerpt: string }>} */
const summaryByN = new Map(CHAPTER_SUMMARIES.map((row) => [row.n, row]));

const el = {
  chSlider: document.getElementById('ch-slider'),
  chInput: document.getElementById('ch-input'),
  peopleHint: document.getElementById('people-hint'),
  peopleSearch: document.getElementById('people-search'),
  peopleList: document.getElementById('people-list'),
  chaptersHint: document.getElementById('chapters-hint'),
  chaptersList: document.getElementById('chapters-list'),
  glossarySearch: document.getElementById('glossary-search'),
  glossaryList: document.getElementById('glossary-list'),
  lookupForm: document.getElementById('lookup-form'),
  lookupWord: document.getElementById('lookup-word'),
  btnAbout: document.getElementById('btn-about'),
  aboutDialog: document.getElementById('about-dialog'),
  aboutClose: document.getElementById('about-close'),
  resourcesHint: document.getElementById('resources-hint'),
  resourcesMount: document.getElementById('resources-mount'),
};

const tabButtons = [...document.querySelectorAll('.tabs [role="tab"]')];
const tabPanels = {
  people: document.getElementById('panel-people'),
  chapters: document.getElementById('panel-chapters'),
  glossary: document.getElementById('panel-glossary'),
  lookup: document.getElementById('panel-lookup'),
  resources: document.getElementById('panel-resources'),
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

/** @param {{ notes?: { ch: number, text: string }[] }} c */
function unlockedNotes(c, cap) {
  const rows = c.notes || [];
  return rows.filter((n) => n.ch <= cap).sort((a, b) => a.ch - b.ch);
}

/** @param {{ notes?: { ch: number, text: string }[] }} c */
function unlockedNotesSearchBlob(c, cap) {
  return unlockedNotes(c, cap)
    .map((n) => n.text)
    .join(' ');
}

/** @param {{ notes?: { ch: number, text: string }[] }} c */
function formatPersonNotesHtml(c) {
  const notes = unlockedNotes(c, currentChapter);
  if (notes.length === 0) {
    return '<p class="empty-state">Ingen beskrivelse låst op endnu for dit læsested — flyt kapitel-slideren frem, eller tilføj note-data.</p>';
  }
  const multi = notes.length > 1;
  return `<div class="person-notes">${notes
    .map(
      (n, i) => `
    <div class="person-note${i > 0 ? ' person-note--follow' : ''}">
      ${multi ? `<p class="meta person-note-from">Kap. ${n.ch}</p>` : ''}
      <p>${escapeHtml(n.text)}</p>
    </div>`,
    )
    .join('')}</div>`;
}

function renderPeople() {
  const q = (el.peopleSearch && el.peopleSearch.value ? el.peopleSearch.value : '').trim().toLowerCase();
  const introduced = CHARS.filter((c) => c.ch <= currentChapter);
  const visible = !q
    ? introduced
    : introduced.filter((c) => {
        const blob =
          `${c.name} ${c.role} ${unlockedNotesSearchBlob(c, currentChapter)}`.toLowerCase();
        return blob.includes(q);
      });

  el.peopleHint.textContent =
    `${introduced.length} personer introduceret t.o.m. kapitel ${currentChapter}. ` +
    `Tekst vises kun for kap. ≤ ${currentChapter} (ingen spoilere fra senere kapitelnoter).`;

  if (introduced.length === 0) {
    el.peopleList.innerHTML = '<p class="empty-state">Ingen personer i data til dette kapitel endnu.</p>';
    return;
  }
  if (visible.length === 0) {
    el.peopleList.innerHTML = '<p class="empty-state">Ingen match — prøv et andet søgeord.</p>';
    return;
  }
  el.peopleList.innerHTML = visible
    .map(
      (c) => `
    <article class="card">
      <h3>${wcUse('wc-face', 'wc-svg')} ${escapeHtml(c.name)}</h3>
      <div class="meta">${escapeHtml(c.role)} · første gang kap. ${c.ch}</div>
      ${formatPersonNotesHtml(c)}
    </article>`,
    )
    .join('');
}

function chapterBodyHtml(n) {
  const row = summaryByN.get(n);
  if (!row) {
    return '<p class="err">Mangler uddrag for dette kapitel.</p>';
  }
  const title = escapeHtml(row.title);
  const excerpt = escapeHtml(row.excerpt);
  return `
    <p class="meta">Engelsk kapiteltitel: <em>${title}</em></p>
    <p class="excerpt-en">${excerpt}</p>
    <p class="meta">Uddrag fra Herman Melville (1851), via Project Gutenberg #2701 — public domain.</p>
  `;
}

function renderChapters() {
  el.chaptersHint.textContent =
    'Kapitler 1–' +
    currentChapter +
    ': korte uddrag på engelsk fra kapitlernes begyndelse (ikke fuld tekst). Spoilere kan forekomme i uddragene.';

  const frag = document.createDocumentFragment();
  for (let n = 1; n <= currentChapter; n++) {
    const det = document.createElement('details');
    det.className = 'chapter-item';
    det.dataset.chapter = String(n);
    const sum = document.createElement('summary');
    const row = summaryByN.get(n);
    const titleText = row ? `Kapitel ${n} · ${row.title}` : `Kapitel ${n}`;
    sum.innerHTML = `<span class="chapter-summary-text">${escapeHtml(titleText)}</span><span class="chapter-chevron">${wcUse('wc-chevron', 'wc-svg')}</span>`;
    const body = document.createElement('div');
    body.className = 'chapter-body';
    body.innerHTML = chapterBodyHtml(n);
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

function renderResourceItem(item) {
  const parts = [];
  parts.push(`<article class="card resource-card">`);
  parts.push(`<h3>${escapeHtml(item.title)}</h3>`);
  parts.push(`<p>${escapeHtml(item.body)}</p>`);
  if (item.image && item.image.src) {
    const cap = item.imageCredit ? `<figcaption class="img-credit">${escapeHtml(item.imageCredit)}</figcaption>` : '';
    parts.push(
      `<figure class="resource-figure"><img loading="lazy" decoding="async" src="${escapeHtml(item.image.src)}" alt="${escapeHtml(item.image.alt || '')}"/>${cap}</figure>`,
    );
  }
  if (item.embed && item.embed.src) {
    const h = Number(item.embed.height) || 400;
    parts.push('<p class="meta">Indlejret side — vises ikke, hvis udgiveren blokerer iframe:</p>');
    parts.push(
      `<div class="embed-shell"><iframe src="${escapeHtml(item.embed.src)}" title="${escapeHtml(item.embed.title || item.title)}" style="height:${h}px" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>`,
    );
  }
  if (item.link) {
    parts.push(
      `<p><a class="btn-secondary resource-open" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">Åbn i browser${wcUse('wc-external')}</a></p>`,
    );
  }
  if (item.extraLink && item.extraLink.href) {
    parts.push(
      `<p><a class="resource-extra" href="${escapeHtml(item.extraLink.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.extraLink.label)}${wcUse('wc-external')}</a></p>`,
    );
  }
  parts.push(`<p class="attribution">${escapeHtml(item.attribution)}</p>`);
  parts.push('</article>');
  return parts.join('\n');
}

function renderResources() {
  el.resourcesHint.textContent =
    'Kuraterede links, billeder (Wikimedia m.fl.) og indlejringer. Privat brug — følg altid kildernes ophavsret og vilkår.';
  el.resourcesMount.innerHTML = RESOURCE_SECTIONS.map(
    (sec) =>
      `<section class="resource-section" aria-label="${escapeHtml(sec.title)}"><h2 class="resource-h2">${escapeHtml(sec.title)}</h2><div class="resource-items">${sec.items.map(renderResourceItem).join('')}</div></section>`,
  ).join('');
}

function openLookup(service) {
  const word = el.lookupWord.value.trim();
  if (!word) {
    el.lookupWord.focus();
    return;
  }
  const enc = encodeURIComponent(word);
  let url = '';
  if (service === 'wiktionary') {
    url = `https://en.wiktionary.org/wiki/Special:Search?search=${enc}`;
  } else if (service === 'wikipedia') {
    url = `https://en.wikipedia.org/wiki/Special:Search?search=${enc}`;
  } else if (service === 'ordnet') {
    url = `https://ordnet.dk/ddo/ordbog?query=${enc}`;
  }
  if (url) window.open(url, '_blank', 'noopener,noreferrer');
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

el.glossarySearch.addEventListener('input', () => {
  renderGlossary(el.glossarySearch.value);
});

el.peopleSearch.addEventListener('input', () => {
  renderPeople();
});

el.btnAbout.addEventListener('click', () => {
  el.aboutDialog.showModal();
});

el.aboutClose.addEventListener('click', () => {
  el.aboutDialog.close();
});

el.lookupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  openLookup('wiktionary');
});

document.querySelectorAll('[data-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openLookup(btn.getAttribute('data-service'));
  });
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
}

setChapterControls();
renderPeople();
renderChapters();
renderGlossary('');
renderResources();
