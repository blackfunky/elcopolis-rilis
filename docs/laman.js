{
  const REPO = 'blackfunky/elcopolis-rilis';
  const el = (tag, text, name) => { const e = document.createElement(tag); if (text) e.textContent = text; if (name) e.className = name; return e; };

  // Kartu skill
  const deck = document.getElementById('kartu');
  const show = kind => {
    deck.replaceChildren(...SKILLS.filter(s => s[0][0] === kind).map(([id, name, text]) => {
      const card = el('li', '', kind), picture = el('img'), words = el('div');
      Object.assign(picture, { src: `img/skill/${id}.jpg`, alt: '', width: 320, height: 320, loading: 'lazy' });
      words.append(el('h3', name), el('p', text));
      card.append(picture, words);
      return card;
    }));
    for (const b of document.querySelectorAll('.saring button')) b.setAttribute('aria-pressed', b.dataset.jenis === kind);
  };
  for (const b of document.querySelectorAll('.saring button')) b.onclick = () => show(b.dataset.jenis);
  show('A');

  // Pelancong
  const names = ['Backpacker', 'Businessman', 'Streetwear', 'Adventurer', 'Photographer', 'Fashionista', 'Explorer', 'Cosplayer'];
  document.getElementById('pelancong').append(...names.map((name, i) => {
    const item = el('li'), picture = el('img');
    Object.assign(picture, { src: `img/pelancong/C0${i + 1}.jpg`, alt: '', width: 192, height: 192, loading: 'lazy' });
    item.append(picture, el('span', name));
    return item;
  }));

  // Papan kecil untuk tiap cara menang. Petak 0 di kanan bawah, lalu berjalan ke kiri seperti di game.
  const COLORS = { 1: '#c9a05b', 2: '#149aab', 3: '#c86132', 4: '#dc4291', 5: '#249b51', 6: '#7353a6', 7: '#e8b92f', 8: '#b92f45', t: '#0f5d74', b: '#8a6a4f' };
  const at = tile => { const s = tile % 10; return [[100 - s * 10, 100], [0, 100 - s * 10], [s * 10, 0], [100, s * 10]][Math.floor(tile / 10)]; };
  const wins = {
    transport: i => GROUPS[i] === 't',
    negara: i => [2, 4, 7].includes(GROUPS[i]),
    sisi: i => i > 10 && i < 20 && GROUPS[i] !== 0,
    akhir: () => false
  };
  for (const board of document.querySelectorAll('svg[data-cara]')) {
    const add = (tag, values) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in values) e.setAttribute(k, values[k]); board.append(e); };
    add('rect', { x: 0, y: 0, width: 110, height: 110, rx: 5, fill: '#4a2a1b' });
    add('rect', { x: 11, y: 11, width: 88, height: 88, fill: '#0f5d74' });
    if (board.dataset.cara !== 'akhir') for (let i = 0; i < 8; i++) add('path', { d: i % 2 ? 'M55 55 L52 50 L55 38 L58 50Z' : 'M55 55 L51.5 48 L55 27 L58.5 48Z', transform: `rotate(${i * 45} 55 55)`, fill: i % 2 ? '#2f7d92' : '#efc77f' });
    for (let i = 0; i < 40; i++) {
      const [x, y] = at(i), isMine = wins[board.dataset.cara](i);
      add('rect', { x: x + .6, y: y + .6, width: 8.8, height: 8.8, rx: 1, fill: isMine ? COLORS[GROUPS[i]] : '#f3e5c8' });
      if (isMine) add('circle', { cx: x + 5, cy: y + 5, r: 2, fill: '#fff' });
    }
    if (board.dataset.cara !== 'akhir') continue;
    ['#ef4444', '#3b82f6', '#22c55e', '#facc15'].forEach((color, i) => {
      const x = 25 + i * 20, isLeft = i === 3;
      add('g', { opacity: isLeft ? 1 : .35 });
      const pawn = board.lastChild;
      pawn.innerHTML = `<ellipse cx="${x}" cy="74" rx="8" ry="3" fill="${color}"/><path d="M${x - 5} 73 L${x - 3} 56 H${x + 3} L${x + 5} 73Z" fill="${color}"/><circle cx="${x}" cy="50" r="6.5" fill="${color}"/>${isLeft ? `<path d="M${x - 7} 42 v-9 l4 4 3-6 3 6 4-4 v9z" fill="#efc77f"/>` : ''}`;
    });
  }

  // Versi yang ditulis di data.js tampil dulu. GitHub hanya ditanya apakah sudah ada yang lebih baru.
  const day = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const showReleases = (list, link, size) => {
    for (const id of ['unduh', 'unduh2']) document.getElementById(id).href = link;
    document.getElementById('versi').textContent = `Versi ${list[0].version}, ${Math.round(size / 1e6)} MB`;
    document.getElementById('rilis').replaceChildren(...list.map(r => {
      const item = el('article'), notes = el('ul'), date = el('time', day.format(new Date(r.date)));
      date.dateTime = r.date;
      notes.append(...r.notes.map(n => el('li', n)));
      item.append(el('h3', `Versi ${r.version}`), date, notes);
      return item;
    }));
  };
  const newest = RELEASES[0].version;
  showReleases(RELEASES, `https://github.com/${REPO}/releases/download/v${newest}/elcopolis-${newest}.apk`, APK_SIZE);
  fetch(`https://api.github.com/repos/${REPO}/releases?per_page=4`).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(list => {
    const releases = list.filter(r => !r.draft && !r.prerelease);
    const apk = releases[0]?.assets.find(a => a.name.endsWith('.apk'));
    if (!apk || releases[0].tag_name === `v${newest}`) return;
    showReleases(releases.map(r => ({
      version: r.tag_name.replace(/^v/, ''), date: r.published_at,
      notes: r.body.split('**Cara memasang')[0].split(/\r?\n/).filter(l => l.startsWith('- ')).map(l => l.slice(2).replace(/[*`]/g, ''))
    })), apk.browser_download_url, apk.size);
  }).catch(reason => console.info('Versi yang lebih baru tidak bisa diperiksa:', reason));
}
