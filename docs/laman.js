{
  const REPO = 'blackfunky/elcopolis-rilis';
  const COLORS = { 1: '#c9a05b', 2: '#149aab', 3: '#c86132', 4: '#dc4291', 5: '#249b51', 6: '#7353a6', 7: '#e8b92f', 8: '#b92f45', t: '#0f5d74', b: '#8a6a4f', 0: '#e5bd78' };
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isThrifty = isCalm || navigator.connection?.saveData === true;
  const find = id => document.getElementById(id);
  const el = (tag, text, name) => { const e = document.createElement(tag); if (text) e.textContent = text; if (name) e.className = name; return e; };
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const pawnShape = color => `<svg viewBox="0 0 30 44"><ellipse cx="15" cy="39" rx="12" ry="4.5" fill="${color}"/><path d="M7 38 11 18h8l4 20z" fill="${color}"/><circle cx="15" cy="11" r="9" fill="${color}"/><circle cx="12" cy="8" r="2.6" fill="#fff" opacity=".7"/></svg>`;

  // Judul jatuh huruf demi huruf, seperti pion yang diletakkan di papan.
  document.querySelectorAll('[data-huruf]').forEach((word, line) => {
    word.replaceChildren(...[...word.textContent].map((letter, i) => { const e = el('i', letter); e.style.animationDelay = `${.15 + line * .45 + i * .055}s`; return e; }));
  });

  // Papan bergerak di halaman depan. Fotonya tetap di bawahnya kalau film tidak bisa diputar.
  const film = find('film');
  if (!isThrifty) {
    film.src = matchMedia('(max-width: 760px)').matches ? 'film/papan-tegak.mp4?v=da967a00' : 'film/papan.mp4?v=da967a00';
    film.addEventListener('playing', () => film.classList.add('jalan'), { once: true });
    film.play().catch(() => {});
    new IntersectionObserver(([e]) => e.isIntersecting ? film.play().catch(() => {}) : film.pause()).observe(film);
  }

  // Bagian halaman muncul saat dilewati.
  const seen = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { e.target.classList.add('ya'); seen.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' });
  const reveal = (items, step = 90) => items.forEach((item, i) => { item.classList.add('muncul'); item.style.setProperty('--tunda', `${i * step}ms`); seen.observe(item); });
  for (const group of ['h2', '.antar', '.cara > li', '.mode > div', '.langkah > li', '.catatan > p', '.foto', '.arena']) for (const part of document.querySelectorAll('section')) reveal([...part.querySelectorAll(group)]);

  // Kartu skill dengan rekaman adegannya. Film baru diambil saat kartunya terlihat.
  const player = new IntersectionObserver(list => {
    for (const { target, isIntersecting } of list) {
      if (!isIntersecting) { target.pause(); continue; }
      if (!target.src) target.src = target.dataset.src;
      target.play().catch(() => {});
    }
  }, { threshold: .35 });
  const deck = find('kartu');
  const show = kind => {
    deck.querySelectorAll('video').forEach(v => { player.unobserve(v); v.pause(); });
    deck.replaceChildren(...SKILLS.filter(s => s[0][0] === kind).map(([id, name, when, what, note, pause], i) => {
      const card = el('li', '', `${kind} bagi`), scene = el('video'), words = el('div'), facts = el('dl');
      card.style.setProperty('--urut', i % 6);
      Object.assign(scene, { muted: true, loop: true, playsInline: true, preload: 'none', poster: `film/${id}.jpg`, width: 480, height: 360 });
      scene.setAttribute('aria-label', `Adegan ${name}`);
      scene.dataset.src = `film/${id}.mp4`;
      if (isThrifty) { scene.controls = true; scene.src = scene.dataset.src; } else player.observe(scene);
      for (const [title, text] of [['Kapan', when], ['Jeda', pause]]) { const row = el('div'); row.append(el('dt', title), el('dd', text)); facts.append(row); }
      words.append(el('h3', name), el('p', what), facts, el('p', note, 'ingat'));
      card.append(scene, words);
      return card;
    }));
    for (const b of document.querySelectorAll('.saring button')) b.setAttribute('aria-pressed', b.dataset.jenis === kind);
  };
  for (const b of document.querySelectorAll('.saring button')) b.onclick = () => show(b.dataset.jenis);
  show('A');

  // Pelancong
  const names = ['Backpacker', 'Businessman', 'Streetwear', 'Adventurer', 'Photographer', 'Fashionista', 'Explorer', 'Cosplayer'];
  find('pelancong').append(...names.map((name, i) => {
    const item = el('li'), picture = el('img');
    item.style.setProperty('--urut', i);
    Object.assign(picture, { src: `img/pelancong/C0${i + 1}.jpg`, alt: '', width: 192, height: 192, loading: 'lazy' });
    item.append(picture, el('span', name));
    return item;
  }));

  // Papan kecil untuk tiap cara menang. Petak 0 di kanan bawah, lalu berjalan ke kiri seperti di game.
  const at = tile => { const s = tile % 10; return [[100 - s * 10, 100], [0, 100 - s * 10], [s * 10, 0], [100, s * 10]][Math.floor(tile / 10)]; };
  const wins = { transport: i => TILES[i][1] === 't', negara: i => [2, 4, 7].includes(TILES[i][1]), sisi: i => i > 10 && i < 20 && TILES[i][1] !== 0, akhir: () => false };
  for (const board of document.querySelectorAll('svg[data-cara]')) {
    const kind = board.dataset.cara;
    const add = (tag, values) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in values) e.setAttribute(k, values[k]); board.append(e); return e; };
    add('rect', { x: 0, y: 0, width: 110, height: 110, rx: 5, fill: '#4a2a1b' });
    add('rect', { x: 11, y: 11, width: 88, height: 88, fill: '#0f5d74' });
    let order = 0;
    if (kind !== 'akhir') { const star = add('g', { class: 'kompas' }); star.innerHTML = [...Array(8).keys()].map(i => `<path d="${i % 2 ? 'M55 55L52 50 55 38 58 50Z' : 'M55 55L51.5 48 55 27 58.5 48Z'}" transform="rotate(${i * 45} 55 55)" fill="${i % 2 ? '#2f7d92' : '#efc77f'}"/>`).join(''); }
    for (let i = 0; i < 40; i++) {
      const [x, y] = at(i), isMine = wins[kind](i);
      add('rect', { x: x + .6, y: y + .6, width: 8.8, height: 8.8, rx: 1, fill: '#f3e5c8' });
      if (!isMine) continue;
      const tile = add('g', { class: 'milik', style: `animation-delay:${.35 * order++}s` });
      tile.innerHTML = `<rect x="${x + .6}" y="${y + .6}" width="8.8" height="8.8" rx="1" fill="${COLORS[TILES[i][1]]}"/><circle cx="${x + 5}" cy="${y + 5}" r="2" fill="#fff"/>`;
    }
    if (kind !== 'akhir') continue;
    ['#ef4444', '#3b82f6', '#22c55e', '#facc15'].forEach((color, i) => {
      const x = 25 + i * 20, isLeft = i === 3;
      add('g', { class: isLeft ? 'juara' : 'kalah', style: `animation-delay:${.7 * i}s;transform-origin:${x}px 76px` }).innerHTML =
        `<ellipse cx="${x}" cy="74" rx="8" ry="3" fill="${color}"/><path d="M${x - 5} 73 L${x - 3} 56 H${x + 3} L${x + 5} 73Z" fill="${color}"/><circle cx="${x}" cy="50" r="6.5" fill="${color}"/>${isLeft ? `<path class="mahkota" d="M${x - 7} 42v-9l4 4 3-6 3 6 4-4v9z" fill="#efc77f"/>` : ''}`;
    });
  }

  // Papan yang bisa dicoba
  {
    const arena = find('arena'), button = find('lempar'), result = find('hasil'), purse = find('uang');
    TILES.forEach(([, group], i) => {
      const tile = el('span', '', i % 10 ? 'petak' : 'petak sudut'), [x, y] = at(i);
      tile.style.cssText = `grid-area:${y / 10 + 1}/${x / 10 + 1};--warna:${COLORS[group]}`;
      arena.append(tile);
    });
    const tiles = [...arena.querySelectorAll('.petak')], pawn = el('div', '', 'pion');
    pawn.innerHTML = pawnShape('#ef4444');
    arena.append(pawn);
    const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
    const FACING = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
    const dice = [0, 1].map(() => {
      const cube = el('div', '', 'kubus');
      cube.append(...[1, 2, 3, 4, 5, 6].map(n => { const face = el('span', '', `muka m${n}`); face.append(...PIPS[n].map(p => { const dot = el('i'); dot.style.gridArea = `${Math.ceil(p / 3)}/${(p - 1) % 3 + 1}`; return dot; })); return face; }));
      find('dadu').append(cube);
      return { cube, turns: 0 };
    });
    let place = 0, money = 2500;
    const stand = () => { const [x, y] = at(place); pawn.style.left = `${(x + 5) / 1.1}%`; pawn.style.top = `${(y + 5) / 1.1}%`; tiles.forEach((t, i) => t.classList.toggle('di', i === place)); };
    const pay = amount => { money += amount; purse.textContent = `$${money.toLocaleString('id-ID')}`; purse.classList.remove('naik', 'turun'); void purse.offsetWidth; purse.classList.add(amount > 0 ? 'naik' : 'turun'); };
    const tell = (title, text) => result.replaceChildren(el('strong', title), text);
    stand();
    button.onclick = async () => {
      button.disabled = true;
      const rolled = dice.map(() => 1 + Math.floor(Math.random() * 6)), sum = rolled[0] + rolled[1];
      dice.forEach((die, i) => { die.turns += 2; const [x, y] = FACING[rolled[i]]; die.cube.style.transform = `rotateX(${x + 360 * die.turns}deg) rotateY(${y + 360 * (die.turns + i)}deg)`; });
      tell('…', 'Dadu berputar');
      await wait(isCalm ? 0 : 1000);
      tell(`${rolled[0]} + ${rolled[1]} = ${sum}`, rolled[0] === rolled[1] ? 'Dadu kembar! Anda boleh melempar lagi.' : 'Anda berjalan.');
      let bonus = '';
      for (let i = 0; i < sum; i++) {
        place = (place + 1) % 40;
        stand();
        pawn.classList.remove('lompat'); void pawn.offsetWidth; pawn.classList.add('lompat');
        if (place === 0) { pay(200); bonus = ' Anda melewati START dan menerima $200.'; }
        await wait(isCalm ? 0 : 210);
      }
      const [name, , about] = TILES[place];
      if (name === 'Pajak') pay(-400);
      await wait(isCalm ? 0 : 250);
      tell(name, about + bonus);
      button.disabled = false;
    };
  }

  // Pion di tepi bawah berjalan mengikuti gulungan halaman.
  {
    const track = find('jejak'), pawn = el('div', '', 'pion');
    track.append(...TILES.map(([, group]) => { const t = el('span'); t.style.setProperty('--warna', COLORS[group]); return t; }), pawn);
    pawn.innerHTML = pawnShape('#ef4444');
    const steps = [...track.querySelectorAll('span')];
    let last = -1, isWaiting = false;
    const move = () => {
      isWaiting = false;
      const room = document.documentElement.scrollHeight - innerHeight, now = Math.min(39, Math.round(39 * scrollY / Math.max(1, room)));
      if (now === last) return;
      last = now;
      pawn.style.left = `${(now + .5) / .4}%`;
      steps.forEach((s, i) => s.classList.toggle('lewat', i <= now));
      pawn.classList.remove('lompat'); void pawn.offsetWidth; pawn.classList.add('lompat');
    };
    addEventListener('scroll', () => { if (!isWaiting) { isWaiting = true; requestAnimationFrame(move); } }, { passive: true });
    addEventListener('resize', move);
    move();
  }

  // Versi yang ditulis di data.js tampil dulu. GitHub hanya ditanya apakah sudah ada yang lebih baru.
  const day = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const showReleases = (list, link, size) => {
    for (const id of ['unduh', 'unduh2']) find(id).href = link;
    find('versi').textContent = `Versi ${list[0].version}, ${Math.round(size / 1e6)} MB`;
    find('rilis').replaceChildren(...list.map(r => {
      const item = el('article'), notes = el('ul'), date = el('time', day.format(new Date(r.date)));
      date.dateTime = r.date;
      notes.append(...r.notes.map(n => el('li', n)));
      item.append(el('h3', `Versi ${r.version}`), date, notes);
      return item;
    }));
    reveal([...find('rilis').children]);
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
