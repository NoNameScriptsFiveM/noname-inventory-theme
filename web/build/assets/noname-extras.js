/* =====================================================================
   NONAME // INVENTORY - extras (search + category filters)
   by NoName Scripts - free & open source

   Standalone add-on: reads the inventory DOM, never touches ox code.
   Delete this file (and its <script> line in index.html) to remove it.
   ===================================================================== */
(() => {
  'use strict';

  // ---- Config ---------------------------------------------------------
  const LANG = (document.documentElement.lang || 'en').slice(0, 2) === 'fr' ? 'fr' : 'en';
  const TXT = {
    en: { search: 'Search an item', all: 'All', weapon: 'Weapons', food: 'Food & drinks', medical: 'Medical', tool: 'Tools', drug: 'Drugs', valuable: 'Valuables' },
    fr: { search: 'Rechercher un item', all: 'Tout', weapon: 'Armes', food: 'Bouffe et boissons', medical: 'Soins', tool: 'Outils', drug: 'Drogues', valuable: 'Valeurs' },
  }[LANG];

  // keywords matched on the item image name (same lists as the CSS colors)
  const CATS = {
    weapon: { rgb: '255, 92, 122', keys: ['/weapon_', '/ammo', '/at_', 'clip.', '/attachment'],
      icon: "<path d='M3 10h14l2-2h2v5h-5l-1 2h-3l-1-2H3z'/><path d='M8 13l-1 5h3l1-5'/>" },
    food: { rgb: '255, 145, 77', keys: ['/water', '/bread', 'burger', 'sandwich', 'cola', 'coffee', 'donut', '/beer', '/wine', '/vodka', '/whiskey', '/pizza', '/taco', '/hotdog', '/chips', '/juice', '/milk', '/soda', 'sprunk', '/apple', '/banana', '/tosti', '/7up', '/40oz'],
      icon: "<path d='M7 3h10l-1.5 18h-7z'/><path d='M7.5 8h9'/>" },
    medical: { rgb: '255, 120, 190', keys: ['bandage', 'medikit', 'firstaid', 'painkiller', '/ifak', 'adrenaline', 'morphine', 'defib', '/armour', '/armor'],
      icon: "<rect x='3' y='3' width='18' height='18' rx='4'/><path d='M12 8v8M8 12h8'/>" },
    tool: { rgb: '92, 214, 255', keys: ['lockpick', 'repairkit', '/radio', '/phone', '/drill', '/scrap', '/iron', '/steel', '/copper', '/plastic', '/rubber', '/glass', '/wrench', '/screwdriver', '/flashlight', '/parachute'],
      icon: "<path d='M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z'/>" },
    drug: { rgb: '170, 125, 255', keys: ['/weed', '/joint', '/coke', 'cocaine', '/meth', '/crack', '/heroin', '/lsd', '/xtc', '/oxy'],
      icon: "<path d='M12 21c0-6 0-9 0-12'/><path d='M12 12C8 12 5 9 5 5c4 0 7 3 7 7zM12 12c4 0 7-3 7-7-4 0-7 3-7 7z'/>" },
    valuable: { rgb: '255, 209, 102', keys: ['/gold', 'diamond', '/rolex', '/jewel', '/necklace', '/ring.', 'goldchain', '/goldbar', '/emerald', '/ruby', '/sapphire', '/money.', '/cash.', 'black_money', 'markedbills', '/bank'],
      icon: "<path d='M6 3h12l3 6-9 12L3 9z'/><path d='M3 9h18'/>" },
  };

  const svg = (p) => `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${p}</svg>`)}")`;

  // filter state per panel (0 = player, 1 = other), kept while the inventory reopens
  const state = [{ q: '', cat: null }, { q: '', cat: null }];

  function catOf(slot) {
    const bg = (slot.getAttribute('style') || '').toLowerCase();
    for (const [id, c] of Object.entries(CATS)) if (c.keys.some((k) => bg.includes(k))) return id;
    return null;
  }

  function apply(panel, idx) {
    const { q, cat } = state[idx];
    const query = q.trim().toLowerCase();
    const active = !!(query || cat);
    panel.querySelectorAll('.inventory-slot').forEach((slot) => {
      const label = slot.querySelector('.inventory-slot-label-text');
      if (!label) { slot.classList.toggle('nn-off', active); slot.classList.remove('nn-hit'); return; }
      const ok = (!query || label.textContent.toLowerCase().includes(query)) && (!cat || catOf(slot) === cat);
      slot.classList.toggle('nn-off', active && !ok);
      slot.classList.toggle('nn-hit', active && ok);
    });
  }

  function build(panel, idx) {
    const head = panel.firstElementChild;
    if (!head || head.querySelector('.nn-tools')) return;
    const bar = document.createElement('div');
    bar.className = 'nn-tools';

    const input = document.createElement('input');
    input.className = 'nn-search';
    input.type = 'text';
    input.placeholder = TXT.search;
    input.value = state[idx].q;
    input.addEventListener('input', () => { state[idx].q = input.value; apply(panel, idx); });
    input.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') { input.value = ''; state[idx].q = ''; apply(panel, idx); input.blur(); } });
    bar.appendChild(input);

    for (const [id, c] of Object.entries(CATS)) {
      const b = document.createElement('button');
      b.className = 'nn-chip' + (state[idx].cat === id ? ' on' : '');
      b.title = TXT[id];
      b.style.setProperty('--k', c.rgb);
      b.style.setProperty('--i', svg(c.icon));
      b.addEventListener('click', () => {
        state[idx].cat = state[idx].cat === id ? null : id;
        bar.querySelectorAll('.nn-chip').forEach((x) => x.classList.toggle('on', x === b && state[idx].cat === id));
        apply(panel, idx);
      });
      bar.appendChild(b);
    }
    head.appendChild(bar);
  }

  let queued = false;
  function scan() {
    queued = false;
    const wrap = document.querySelector('.inventory-wrapper');
    if (!wrap) return;
    const panels = [...wrap.querySelectorAll(':scope > .inventory-grid-wrapper')];
    panels.forEach((p, i) => { build(p, i ? 1 : 0); apply(p, i ? 1 : 0); });
  }

  new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(scan); } })
    .observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();
