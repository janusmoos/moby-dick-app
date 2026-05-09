# Moby Dick Reading Companion — Project Specification

## Overview
A personal reading companion app for Herman Melville's *Moby Dick* (135 chapters). Built as a **Progressive Web App (PWA)** — installable to iPhone home screen via Safari with no App Store, no Apple Developer account, and no expiry. This is the right approach for EU users wanting a native-feeling iPhone app without sideloading complexity.

## Why PWA (not sideloading)
- Safari → Share → "Add to Home Screen" = icon on home screen, launches fullscreen
- No Apple Developer account (€99/year) required
- No 7-day certificate expiry (the AltStore/Sideloadly free-cert problem)
- EU alternative marketplaces (AltStore PAL etc.) still require developer notarization — not simpler
- HTTPS + manifest + service worker = full PWA, works offline after first load

---

## Core Features

### 1. Chapter Progress Tracker
- Slider (1–135) + number input, always visible at top
- All content filters based on current chapter setting
- State persists via `localStorage`

### 2. Character Gallery
- Shows only characters introduced up to current chapter
- Each card: emoji icon, name, role, chapter of first appearance, spoiler-free description
- **Critical**: no spoilers — descriptions only reference what is known at time of introduction

### 3. Chapter Summaries
- List of chapters 1 through current chapter
- Click to expand → AI-generated spoiler-free summary (Danish)
- Summaries cached in `localStorage` so API is only called once per chapter
- Loading state while fetching

### 4. Glossary
- Static searchable list of ~20 nautical and archaic terms
- Search filters by word and definition text

### 5. Word Lookup
- User inputs a word/phrase
- Optional: paste a quote from the book for context
- AI explains the word as Melville used it (Danish, plain text)
- Result cached by word in `localStorage`

---

## Tech Stack
- **Vanilla JavaScript** (ES6+) — no framework needed
- **CSS** — mobile-first, custom dark theme
- **Anthropic Claude API** — `claude-sonnet-4-5` via `/v1/messages`
- **PWA**: `manifest.json` + Service Worker (`sw.js`)
- **No build step** — plain files, deploy as-is

---

## File Structure
```
moby-dick-app/
├── index.html
├── manifest.json
├── sw.js
├── style.css
├── app.js
├── data.js          # static character + glossary data
├── api.js           # Claude API calls
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

---

## manifest.json
```json
{
  "name": "Moby Dick Læseguide",
  "short_name": "Moby Dick",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#12111e",
  "theme_color": "#12111e",
  "icons": [
    { "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

---

## Service Worker (sw.js)
Cache-first strategy. Cache all local assets on install. For API calls, always go to network (no caching of AI responses at SW level — handled in app logic via localStorage).

```js
const CACHE = 'moby-v1';
const ASSETS = ['/', '/index.html', '/style.css', '/app.js', '/data.js', '/api.js', '/icons/icon-192.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(ASSETS))
));
self.addEventListener('fetch', e => e.respondWith(
  caches.match(e.request).then(r => r || fetch(e.request))
));
```

---

## API Key Handling
Since this is a personal app, the cleanest solution is a **settings screen** where the user enters their Anthropic API key once. Store it in `localStorage`. Never hardcode it in source files.

```js
// api.js
function getKey() {
  return localStorage.getItem('anthropic_key') || '';
}

async function callClaude(system, user) {
  const key = getKey();
  if (!key) { throw new Error('NO_KEY'); }
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-5',
      max_tokens: 800,
      system,
      messages: [{ role: 'user', content: user }]
    })
  });
  const data = await res.json();
  if (data.error) { throw new Error(data.error.message); }
  return data.content[0].text;
}
```

> **Note:** The header `anthropic-dangerous-direct-browser-access: true` is required for direct browser-to-API calls. For a personal app this is fine. For anything public-facing, route calls through a serverless function instead.

---

## data.js — Static Data

### Characters
```js
export const CHARS = [
  { name: 'Ishmael',        ch: 1,  role: 'Fortæller',          em: '✍️',  desc: 'En ung, filosofisk mand fra Manhattan, der søger til søs for at flygte fra livets tristesse. Han er bogens jeg-fortæller og læserens guide om bord på Pequod.' },
  { name: 'Queequeg',       ch: 3,  role: 'Harpuner',           em: '🗡️', desc: 'En dygtig harpuner fra den fiktive Stillehavsø Kokovoko. Trods sit vilde udseende er han generøs og modig, og han bliver Ishmaels nære ven.' },
  { name: 'Captain Peleg',  ch: 16, role: 'Medejer af Pequod',  em: '⚓',  desc: 'En pensioneret hvalfangerkaptajn og en af Pequods Quaker-ejere. Bister men retfærdig – han tager sig af hyringen af besætningen.' },
  { name: 'Captain Bildad', ch: 16, role: 'Medejer af Pequod',  em: '📖', desc: 'Den anden Quaker-medejer af Pequod. Berygtet for sin gerrighed med mandskabers hyre, men dybt from i ord og fremtoning.' },
  { name: 'Elijah',         ch: 19, role: 'Profet',             em: '🔮', desc: 'En dunkel, tilsyneladende sindssyg fremmede på kajen i Nantucket, der antyder uhyggelige ting om kaptajn Ahab og den kommende sejlads.' },
  { name: 'Starbuck',       ch: 26, role: 'Førstyrmand',        em: '⭐', desc: 'En mager, stødig nantucketer og Pequods førstyrmand. Dybt moralsk og religiøs – han sætter forsigtighed og fornuft over dumdristighed.' },
  { name: 'Stubb',          ch: 27, role: 'Andenstyrmand',      em: '💨', desc: 'Pequods godmodige andenstyrmand fra Cape Cod, altid med piben i munden. Han møder fare med afslappet humor og livsglæde.' },
  { name: 'Flask',          ch: 27, role: 'Tredjestyrman',      em: '🎯', desc: 'Pequods korte, kampivrige tredjestyrman fra Marthas Vineyard. Aggressiv og fantasiløs – for ham er hvalfangst ren sport.' },
  { name: 'Tashtego',       ch: 27, role: 'Harpuner',           em: '🪶', desc: 'En stolt Gay Head-indianer (Wampanoag) og harpuner i Stubbs båd. Dygtig og frygtløs i jagten.' },
  { name: 'Daggoo',         ch: 27, role: 'Harpuner',           em: '🌍', desc: 'En høj afrikansk harpuner i Flasks båd. Værdig og imponerende – en af Pequods mest markante skikkelser.' },
  { name: 'Pip',            ch: 27, role: 'Kahytdreng',         em: '🥁', desc: 'En ung og lystig sort dreng fra Alabama, der tjener som skibets kahytdreng og tamburinspiller.' },
  { name: 'Captain Ahab',   ch: 28, role: 'Kaptajn på Pequod',  em: '🌊', desc: 'Pequods mørke, magnetiske kaptajn. En erfaren hvalfanger fra Nantucket, der går på et proteseben af hvalben. Hans tilstedeværelse mærkes, længe inden han viser sig.' },
  { name: 'Fedallah',       ch: 48, role: 'Ahabs harpuner',     em: '🌙', desc: 'En gådefuld parsee med en lang hvidstribet turban, skjult i Ahabs hemmelige bådbesætning. Stille og fremmed for denne verden.' },
];
```

### Glossary
```js
export const GLOSSARY = [
  { word: 'Ambergris',   def: 'Et sjældent, voksagtigt stof produceret i spermhvalens tarme. Meget værdifuldt som fiksativ i parfume.' },
  { word: 'Binnacle',    def: 'En holder på dækket til skibets kompas, placeret så rorsmanden nemt kan aflæse det.' },
  { word: 'Blubber',     def: 'Det tykke fedtlag under hvalens hud, der skæres af og smeltes ned til olie.' },
  { word: 'Capstan',     def: 'En stor lodret roterende cylinder på dækket, brugt til at hale tunge tove eller ankre ind.' },
  { word: 'Fluke',       def: 'En af de to lapper af hvalens vandrette halefinne. Når hvalen fluker, løfter den halen inden den dykker.' },
  { word: "Fo'c'sle",    def: 'Forkortelse for forecastle – den forreste del af skibet under dæk, hvor sømændene bor. Udtales FOHK-sul.' },
  { word: 'Gam',         def: 'Et socialt møde på åbent hav mellem besætningerne fra to skibe, hvor kaptajner og sømænd udveksler nyheder.' },
  { word: 'Harpoon',     def: 'Et slebet spyd kastet i hånden for at ramme og fastholde en hval. Forbundet med en lang line.' },
  { word: 'Lance',       def: 'Et langt, tyndt spyd brugt til at dræbe en harponeret hval ved at nå dens vitale organer.' },
  { word: 'Larboard',    def: 'Gammelt ord for venstre side af skibet set fremad. Nu erstattet af bagbord (eng: port).' },
  { word: 'Lay',         def: 'Sømænds andel af fortjenesten fra togtet, udtrykt som en brøkdel (fx 1/300) i stedet for fast løn.' },
  { word: 'Leviathan',   def: 'Et bibelsk havuhyre – brugt poetisk i Moby Dick om hvaler generelt, særligt spermhvalen.' },
  { word: 'Nantucket',   def: 'En ø ud for Massachusetts, centrum for den amerikanske hvalfangerindustri i 1800-tallet.' },
  { word: 'Pequod',      def: 'Navnet på Ahabs hvalfangerskib, sandsynligvis opkaldt efter Pequot-folket i New England.' },
  { word: 'Quarterdeck', def: 'Den bagerste del af øverste dæk – traditionelt officerernes og kaptajnens domæne.' },
  { word: 'Spermaceti',  def: 'Et voksagtigt stof fra spermhvalens hovedhule, eftertragtede til stearinlys og lampeolier.' },
  { word: 'Spout',       def: 'Den damp som en hval udånder gennem sit blæsehul. Formen afslørede hvilken hvalart det var.' },
  { word: 'Starboard',   def: 'Højre side af skibet set fremad (styrbord).' },
  { word: 'Stave',       def: 'Et vers eller omkvæd (Stubb synger staves); også en planke i en tønde.' },
  { word: 'Try-works',   def: 'Store jerngryder på en murstensovn på dækket, brugt til at udsmelte hvalspæk til olie.' },
];
```

---

## AI Prompts

### Chapter summary
```
system: "You are a Moby Dick literary guide. Write a spoiler-free summary of the given chapter only — never reference events from later chapters. Reply in Danish. Max 3 sentences."

user: "Summarize chapter [N] of Moby Dick by Herman Melville. No spoilers from later chapters."
```

### Word lookup
```
system: "You are a Moby Dick and 19th-century maritime expert. Explain the given word as Melville used it: its meaning, nautical or archaic nuance, and how it functions in his prose. Reply in Danish, plain text only."

user: "Explain the word \"[WORD]\" as Melville used it in Moby Dick.\n\nContext from the text: \"[QUOTE]\"" 
(omit context line if no quote provided)
```

---

## Design Tokens
```css
--bg:       #12111e;
--panel:    #1a1830;
--border:   #2e2848;
--gold:     #c9a96e;
--muted:    #6b5e45;
--text:     #d4c4a8;
--accent:   #0e2040;
--font:     Georgia, serif;
--max-w:    500px;
```

---

## UI Structure
```
┌─────────────────────────┐
│  🐋  MOBY DICK          │  ← fixed header
│  LÆSEGUIDE              │
├─────────────────────────┤
│  Kap. ━━━●━━━━  [27]   │  ← chapter picker (always visible)
├─────────────────────────┤
│ 👥 │ 📜 │ ⚓ │ 🔍       │  ← tab bar
├─────────────────────────┤
│                         │
│   [tab content]         │  ← scrollable content area
│                         │
└─────────────────────────┘
```

### Tab: 👥 Personer
- Count hint: "X personer introduceret t.o.m. kapitel N"
- Cards, each: emoji + name + role + chapter + description
- Hidden if character.ch > currentChapter

### Tab: 📜 Kapitler
- Accordion list of chapters 1..currentChapter
- Click to expand → fetch summary (if not cached) → display
- Cache key: `summary_ch_[N]` in localStorage

### Tab: ⚓ Ordliste
- Search input filters cards in real time

### Tab: 🔍 Slå op
- Text input for word
- Textarea for optional quote/context
- "Slå op" button → API call → result card
- Cache key: `lookup_[word]` in localStorage

### ⚙️ Settings (gear icon or bottom link)
- Input field: "Anthropic API Key"
- Saved to localStorage as `anthropic_key`
- Shown on first launch if key is missing

---

## localStorage Schema
```
anthropic_key       → string (API key)
current_chapter     → number (1–135)
summary_ch_1        → string (cached summary)
summary_ch_2        → string
...
lookup_leviathan    → string (cached word explanation)
lookup_gam          → string
...
```

---

## Deployment (free, HTTPS, no server needed)

### Option A: Netlify (recommended)
1. Push to GitHub
2. Connect repo to Netlify → auto-deploy
3. Get `https://yourapp.netlify.app`
4. Open in Safari on iPhone → Share → Add to Home Screen

### Option B: GitHub Pages
1. Push to GitHub
2. Settings → Pages → Deploy from branch `main` / `root`
3. Get `https://username.github.io/moby-dick-app`

### Option C: Local + ngrok (for testing)
```bash
npx serve .          # local server on :3000
ngrok http 3000      # HTTPS tunnel → test on real iPhone
```

---

## iPhone Installation Steps (for user)
1. Open Safari on iPhone (must be Safari, not Chrome)
2. Navigate to the app URL
3. Tap the **Share** button (box with arrow)
4. Scroll down → tap **"Add to Home Screen"**
5. Tap **Add** → app icon appears on home screen
6. Launch from home screen → opens fullscreen, no browser UI

---

## Cursor Prompt to Get Started
Paste this into Cursor's chat to begin:

> "Build a PWA reading companion app for Moby Dick (Herman Melville, 135 chapters) using vanilla JavaScript and CSS — no framework, no build step. Follow the spec in this file exactly. Start by creating the file structure, then implement index.html, style.css, manifest.json, sw.js, data.js, api.js, and app.js. The app has 4 tabs: character gallery (filtered by chapter), chapter summaries (AI-generated via Anthropic API), glossary (searchable), and word lookup (AI-powered). API key is entered by user and stored in localStorage. Design uses a dark nautical theme with Georgia serif font."
