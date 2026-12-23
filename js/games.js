/* ИГРОТЕКА. Каждая игра — функция (el): рисует себя в el и возвращает функцию очистки, если есть таймеры */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, a, b, c) => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : c);
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

/* Память браузера. Если она закрыта, сайт работает, но ничего не запоминает */
const store = {
  get(k, d) { try { const v = localStorage.getItem('bank.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('bank.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem('bank.' + k); } catch (e) { /* нечего удалять */ } }
};

let audio;
function tone(freq, dur = .35, type = 'triangle') {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.3, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(t + dur);
  } catch (e) { /* без звука тоже работает */ }
}
const gong = () => [523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, .7), i * 180));

/* Отсчёт по часам, а не по тикам: не сбивается, когда вкладка в фоне */
function countdown(sec, onTick, onEnd) {
  let left = sec, end = 0, id = 0;
  const now = () => id ? Math.max(0, Math.ceil((end - Date.now()) / 1000)) : left;
  const api = {
    get left() { return now(); }, get on() { return !!id; },
    start() { if (id || left <= 0) return; end = Date.now() + left * 1000; id = setInterval(() => { const n = now(); onTick(n); if (!n) { api.stop(); onEnd && onEnd(); } }, 200); },
    stop() { left = now(); clearInterval(id); id = 0; },
    set(s) { api.stop(); left = s; onTick(s); }
  };
  return api;
}

const PLAY = {
  /* Запомнить имена по порядку */
  snezhok(el) {
    let chain, step, timer, alive = true;
    const size = n => Math.min(230, 92 + n * 17);
    const ball = n => `<div class="ball" style="width:${size(n)}px;height:${size(n)}px">${n}</div>`;
    const start = () => { chain = []; const pool = mix(NAMES); next(pool); };
    const next = pool => {
      chain.push(pool[chain.length]); step = 0; let i = 0;
      const show = () => {
        if (!alive) return;
        if (i < chain.length) { el.innerHTML = ball(chain.length) + `<p class="big">${chain[i++]}</p><p class="hint">Запоминайте порядок</p>`; timer = setTimeout(show, chain.length > 5 ? 1000 : 1300); }
        else ask(pool);
      };
      show();
    };
    const ask = pool => {
      const extra = pool.filter(n => !chain.includes(n)).slice(0, Math.max(3, 6 - chain.length));
      el.innerHTML = ball(chain.length) + `<p class="hint" id="s-h">Кто был первым? Нажимайте имена по порядку</p><div class="row" id="s-n">${mix([...chain, ...extra]).map(n => `<button class="btn" data-n="${n}">${n}</button>`).join('')}</div>`;
      el.querySelector('#s-n').onclick = e => {
        const b = e.target.closest('[data-n]'); if (!b || b.disabled) return;
        if (b.dataset.n === chain[step]) {
          b.disabled = true; step++; tone(440 + step * 45, .2);
          el.querySelector('#s-h').textContent = step < chain.length ? `Верно, осталось ${chain.length - step}` : 'Ком растёт!';
          if (step === chain.length) { el.querySelectorAll('button').forEach(x => x.disabled = true); timer = setTimeout(() => chain.length < NAMES.length ? next(pool) : over(true), 900); }
        } else over();
      };
    };
    const over = win => {
      const n = win ? chain.length : chain.length - 1, best = Math.max(n, store.get('snezhok', 0)); store.set('snezhok', best); if (win) gong(); else tone(160, .5);
      el.innerHTML = ball(n) + `<p class="big">${win ? 'Вы запомнили всех!' : 'Ком рассыпался'}</p><p class="hint">Запомнили подряд: ${plural(n, 'имя', 'имени', 'имён')}. Лучший результат: ${best}.${win ? '' : ' Правильный порядок: ' + chain.join(', ') + '.'}</p><button class="btn">Ещё раз</button>`;
      el.querySelector('button').onclick = start;
    };
    el.innerHTML = ball(1) + `<p class="hint">На экране по очереди появятся имена. Повторите их по порядку. Каждый раунд добавляет одно новое имя.</p><button class="btn">Катить ком</button>`;
    el.querySelector('button').onclick = start;
    return () => { alive = false; clearTimeout(timer); };
  },

  koleso(el) {
    const cols = ['#5b93e0', '#f2994a', '#e0716c', '#5bb974', '#a08ddb', '#f5cf6b'], n = QUESTIONS.length, a = 2 * Math.PI / n;
    const pt = (r, t) => (200 + r * Math.sin(t)).toFixed(1) + ' ' + (200 - r * Math.cos(t)).toFixed(1);
    let ang = 0, timer, left = mix(QUESTIONS.map((_, i) => i));
    el.innerHTML = `<div class="whl"><svg class="wheel" viewBox="0 0 400 400" role="img" aria-label="Колесо с двенадцатью вопросами"><circle cx="200" cy="200" r="198" fill="#fffdf8"/>${QUESTIONS.map((_, i) => `<path d="M200 200L${pt(188, i * a - a / 2)}A188 188 0 0 1 ${pt(188, i * a + a / 2)}Z" fill="${cols[i % 6]}"/><text x="${pt(152, i * a).split(' ')[0]}" y="${+pt(152, i * a).split(' ')[1] + 10}" text-anchor="middle" font-family="Rubik" font-weight="700" font-size="28" fill="#1b2a38">${i + 1}</text>`).join('')}<circle cx="200" cy="200" r="34" fill="#1b2a38"/><circle cx="200" cy="200" r="13" fill="#f2994a"/></svg></div>
      <p class="big" style="font-size:clamp(24px,4vw,40px);min-height:2.3em" aria-live="polite">Крутите и отвечайте</p><button class="btn">Крутить колесо</button>`;
    const w = el.querySelector('.wheel'), t = el.querySelector('.big'), b = el.querySelector('button');
    b.onclick = () => {
      if (!left.length) left = mix(QUESTIONS.map((_, i) => i));
      const i = left.pop(), target = (360 - i * 360 / n) % 360;
      ang += 1440 + ((target - ang % 360) + 360) % 360;
      w.style.transform = `rotate(${ang}deg)`; b.disabled = true; t.textContent = '…';
      timer = setTimeout(() => { t.textContent = QUESTIONS[i]; b.disabled = false; tone(660, .4); }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 100 : 3500);
    };
    return () => clearTimeout(timer);
  },

  krokodil(el) {
    let deck = [], set = 'Простые', sc = [0, 0], turn = 0, word, cd;
    const lobby = msg => {
      el.innerHTML = `<div class="score"><span>Команда 1 <b>${sc[0]}</b></span><span>Команда 2 <b>${sc[1]}</b></span></div><p class="big">${msg || 'Слово видит только тот, кто показывает'}</p><div class="row" id="k-s">${Object.keys(WORDS).map(k => `<button class="chip" aria-pressed="${k === set}">${k}</button>`).join('')}</div><p class="hint">Говорить нельзя, показывать буквы тоже. За минуту нужно угадать как можно больше слов.</p><div class="row"><button class="btn" id="k-go">Ход команды ${turn + 1}: начать минуту</button>${sc[0] + sc[1] ? '<button class="btn line" id="k-0">Обнулить счёт</button>' : ''}</div>`;
      el.querySelector('#k-s').onclick = e => { const b = e.target.closest('.chip'); if (b) { set = b.textContent; deck = []; lobby(msg); } };
      el.querySelector('#k-go').onclick = go;
      const z = el.querySelector('#k-0'); if (z) z.onclick = () => { sc = [0, 0]; turn = 0; lobby(); };
    };
    const draw = () => { if (!deck.length) deck = mix(WORDS[set]); word = deck.pop(); el.querySelector('#k-w').textContent = word; };
    const go = () => {
      let got = 0;
      el.innerHTML = `<div class="clock">1:00</div><p class="big" id="k-w"></p><div class="row"><button class="btn" id="k-y">Угадали</button><button class="btn line" id="k-n">Пропустить</button></div><p class="hint">Угадано: <span id="k-c">0</span></p>`;
      draw();
      el.querySelector('#k-y').onclick = () => { got++; tone(700, .15); el.querySelector('#k-c').textContent = got; draw(); };
      el.querySelector('#k-n').onclick = draw;
      cd = countdown(60, s => { const c = el.querySelector('.clock'); c.textContent = mmss(s); c.classList.toggle('end', s <= 10); }, () => {
        gong(); sc[turn] += got; const who = turn + 1; turn = 1 - turn; lobby(`Время! Команда ${who}: ${plural(got, 'слово', 'слова', 'слов')}`);
      });
      cd.start();
    };
    lobby();
    return () => cd && cd.stop();
  },

  melodiya(el) {
    const F = [262, 294, 330, 392, 440], N = ['До', 'Ре', 'Ми', 'Соль', 'Ля'], C = ['#5b93e0', '#5bb974', '#f5cf6b', '#f2994a', '#e0716c'];
    let seq = [], pos = 0, mine = false, ts = [], best = store.get('melodiya', 0);
    el.innerHTML = `<div class="score"><span>Длина мелодии <b id="m-n">0</b></span><span>Рекорд <b id="m-b">${best}</b></span></div><p class="hint" id="m-t" aria-live="polite">Послушайте мелодию и повторите её. Каждый раунд добавляет одну ноту. Можно играть клавишами 1–5.</p><div class="pads">${N.map((n, i) => `<button class="pad" style="--pc:${C[i]};--h:${62 + i * 9}%" data-i="${i}">${n}</button>`).join('')}</div><button class="btn" id="m-go">Начать</button>`;
    const $ = s => el.querySelector(s), pads = [...el.querySelectorAll('.pad')], later = (f, t) => ts.push(setTimeout(f, t));
    const hit = i => { pads[i].classList.add('lit'); tone(F[i], .45); later(() => pads[i].classList.remove('lit'), 260); };
    const round = () => {
      seq.push(Math.floor(Math.random() * 5)); pos = 0; mine = false; $('#m-n').textContent = seq.length; $('#m-t').textContent = 'Слушайте…';
      const gap = Math.max(330, 620 - seq.length * 25);
      seq.forEach((n, k) => later(() => hit(n), 500 + k * gap));
      later(() => { mine = true; $('#m-t').textContent = 'Теперь вы'; }, 500 + seq.length * gap);
    };
    const press = i => {
      hit(i); if (!mine) return;
      if (i !== seq[pos]) { mine = false; const r = seq.length - 1; best = Math.max(best, r); store.set('melodiya', best); $('#m-b').textContent = best; $('#m-t').textContent = `Не та нота. Вы повторили мелодию из ${plural(r, 'ноты', 'нот', 'нот')}.`; $('#m-go').hidden = false; $('#m-go').textContent = 'Ещё раз'; return; }
      if (++pos === seq.length) { mine = false; $('#m-t').textContent = 'Верно!'; later(round, 700); }
    };
    $('.pads').onclick = e => { const p = e.target.closest('.pad'); if (p) press(+p.dataset.i); };
    const key = e => { if (e.key >= '1' && e.key <= '5' && !e.repeat) press(e.key - 1); };
    addEventListener('keydown', key);
    $('#m-go').onclick = () => { seq = []; $('#m-go').hidden = true; round(); };
    return () => { ts.forEach(clearTimeout); removeEventListener('keydown', key); };
  },

  pary(el) {
    let t;
    const start = () => {
      const set = mix(HOLIDAYS).slice(0, 6), cards = mix(set.flatMap(([a, b], i) => [[i, a, ''], [i, b, 'date']]));
      let open = [], moves = 0, found = 0;
      const back = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l5.6 13.2 14.4 1.2-11 9.4 3.4 14L24 34.4 11.6 41.800l3.400-14-11-9.400 14.400-1.200z" fill="#1b2a38"/></svg>';
      el.innerHTML = `<div class="score"><span>Ходы <b id="p-m">0</b></span><span>Пары <b id="p-f">0</b> из 6</span></div><div class="mem">${cards.map((c, i) => `<button data-i="${i}" aria-label="Закрытая карточка ${i + 1}">${back}</button>`).join('')}</div><p class="hint" aria-live="polite">Откройте праздник и его дату.</p><button class="btn line">Новая раскладка</button>`;
      const face = (b, up) => { const c = cards[b.dataset.i]; b.className = up ? 'up ' + c[2] : ''; b.innerHTML = up ? c[1] : back; up ? b.removeAttribute('aria-label') : b.setAttribute('aria-label', 'Закрытая карточка ' + (+b.dataset.i + 1)); };
      el.querySelector('.line').onclick = start; clearTimeout(t);
      el.querySelector('.mem').onclick = e => {
        const b = e.target.closest('button'); if (!b || b.classList.contains('up') || open.length === 2) return;
        face(b, true); open.push(b); if (open.length < 2) return;
        el.querySelector('#p-m').textContent = ++moves;
        const [x, y] = open, ok = cards[x.dataset.i][0] === cards[y.dataset.i][0], hint = el.querySelector('.hint');
        if (ok) { open.forEach(o => o.classList.add('hit')); open = []; tone(660, .3); const p = set[cards[x.dataset.i][0]]; hint.textContent = `${p[0]}: ${p[1]}`; el.querySelector('#p-f').textContent = ++found; if (found === 6) { gong(); hint.textContent = `Все пары найдены за ${plural(moves, 'ход', 'хода', 'ходов')}.`; } }
        else t = setTimeout(() => { open.forEach(o => face(o, false)); open = []; }, 1300);
      };
    };
    start(); return () => clearTimeout(t);
  },

  viktorina(el) {
    let teams = 1;
    const lobby = () => {
      el.innerHTML = `<p class="big">Выберите тему</p><div class="row">${Object.keys(QUIZ).map(k => `<button class="btn" data-k="${k}">${k}</button>`).join('')}</div><p class="hint">По восемь вопросов в каждой теме. Команды отвечают по очереди.</p><div class="row" role="group" aria-label="Сколько команд">${[1, 2, 3, 4].map(n => `<button class="chip" data-t="${n}" aria-pressed="${n === teams}">${n === 1 ? 'Один игрок' : plural(n, 'команда', 'команды', 'команд')}</button>`).join('')}</div>`;
      el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) { teams = +b.dataset.t; lobby(); } else if (b.dataset.k) run(b.dataset.k); };
    };
    const run = k => {
      el.onclick = null; const qs = mix(QUIZ[k]), sc = Array(teams).fill(0); let i = 0;
      const show = () => {
        const [q, o, why] = qs[i], who = i % teams;
        el.innerHTML = `<div class="score">${sc.map((s, n) => `<span${teams > 1 && n === who ? ' style="text-decoration:underline;text-underline-offset:6px"' : ''}>${teams > 1 ? 'Команда ' + (n + 1) : 'Верно'} <b>${s}</b></span>`).join('')}<span>Вопрос ${i + 1} из ${qs.length}</span></div><p class="big" style="font-size:clamp(24px,3.6vw,40px)">${q}</p><div class="opts">${mix(o).map(x => `<button class="opt">${x}</button>`).join('')}</div><p class="hint" aria-live="polite" id="q-w"></p><button class="btn" id="q-n" style="visibility:hidden">${i + 1 < qs.length ? 'Дальше' : 'Результат'}</button>`;
        el.querySelector('.opts').onclick = e => {
          const b = e.target.closest('.opt'); if (!b || b.disabled) return; const ok = b.textContent === o[0];
          el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.textContent === o[0]) x.classList.add('ok'); }); if (!ok) b.classList.add('no'); else sc[who]++;
          tone(ok ? 700 : 170, .35); el.querySelector('#q-w').textContent = (ok ? 'Верно. ' : 'Не совсем. ') + why;
          const n = el.querySelector('#q-n'); n.style.visibility = ''; n.focus({ preventScroll: true });
        };
        el.querySelector('#q-n').onclick = () => { if (++i < qs.length) show(); else end(); };
      };
      const end = () => {
        gong(); const top = Math.max(...sc), w = sc.flatMap((s, n) => s === top ? [n + 1] : []);
        el.innerHTML = `<p class="big">${teams === 1 ? `Верно ${sc[0]} из ${qs.length}` : w.length > 1 ? 'Ничья: команды ' + w.join(' и ') : 'Победила команда ' + w[0]}</p>${teams > 1 ? `<div class="score">${sc.map((s, n) => `<span>Команда ${n + 1} <b>${s}</b></span>`).join('')}</div>` : ''}<button class="btn">Выбрать другую тему</button>`;
        el.querySelector('button').onclick = lobby;
      };
      show();
    };
    lobby();
    return () => { el.onclick = null; };
  },

  professii(el) {
    let list, i, pts;
    const start = () => { list = mix(JOBS).slice(0, 6); i = 0; pts = 0; show(); };
    const show = () => {
      const [ans, cl, wrong] = list[i]; let n = 1;
      const opts = mix([ans, ...wrong]);
      el.innerHTML = `<div class="score"><span>Очки <b>${pts}</b></span><span>Загадка ${i + 1} из ${list.length}</span></div><div id="j-c" aria-live="polite"></div><div class="opts">${opts.map(o => `<button class="opt">${o}</button>`).join('')}</div><div class="row"><button class="btn line" id="j-h"></button><button class="btn" id="j-n" hidden>${i + 1 < list.length ? 'Следующая' : 'Результат'}</button></div>`;
      const h = el.querySelector('#j-h'), c = el.querySelector('#j-c');
      const clue = () => { c.innerHTML = cl.slice(0, n).map((x, k) => `<p class="${k === n - 1 ? 'big' : 'hint'}" style="margin:0 auto 10px;${k === n - 1 ? 'font-size:clamp(23px,3.4vw,38px)' : ''}">${x}</p>`).join(''); h.textContent = `Ещё подсказка (за ответ сейчас ${plural(4 - n, 'очко', 'очка', 'очков')})`; h.hidden = n === 3; };
      clue(); h.onclick = () => { n++; clue(); };
      el.querySelector('.opts').onclick = e => {
        const b = e.target.closest('.opt'); if (!b || b.disabled) return; const ok = b.textContent === ans; if (ok) pts += 4 - n; else b.classList.add('no');
        el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.textContent === ans) x.classList.add('ok'); });
        tone(ok ? 700 : 170, .35); el.querySelector('.score b').textContent = pts; h.hidden = true; el.querySelector('#j-n').hidden = false;
      };
      el.querySelector('#j-n').onclick = () => { if (++i < list.length) show(); else { gong(); el.innerHTML = `<p class="big">${plural(pts, 'очко', 'очка', 'очков')} из ${list.length * 3}</p><p class="hint">Теперь загадайте профессию друг другу: три подсказки, от трудной к лёгкой.</p><button class="btn">Играть ещё</button>`; el.querySelector('button').onclick = start; } };
    };
    el.innerHTML = `<p class="big">Кто это?</p><p class="hint">Угадали с первой подсказки — три очка, со второй — два, с третьей — одно.</p><button class="btn">Начать</button>`;
    el.querySelector('button').onclick = start;
  },

  komandy(el) {
    el.classList.add('w');
    el.innerHTML = `<div class="two"><label>Имена, каждое с новой строки<textarea id="t-n" rows="9">${esc(store.get('names', 'Вика\nСаша\nМаша\nДима\nАня\nЛёша\nНастя\nКостя'))}</textarea></label><div style="display:grid;gap:16px;align-content:start"><label>Сколько команд<select id="t-c">${[2, 3, 4, 5, 6].map(n => `<option>${n}</option>`).join('')}</select></label><button class="btn" id="t-go">Разделить</button><button class="btn line" id="t-one">Выбрать одного</button><p class="log">Имена остаются только в этом браузере.</p></div></div><div id="t-r" aria-live="polite"></div>`;
    const $ = s => el.querySelector(s), names = () => { const v = $('#t-n').value; store.set('names', v); return v.split('\n').map(x => x.trim()).filter(Boolean); };
    const need = '<p>Впишите хотя бы два имени.</p>';
    $('#t-go').onclick = () => { const n = names(), k = +$('#t-c').value; if (n.length < 2) return void ($('#t-r').innerHTML = need); const t = Array.from({ length: Math.min(k, n.length) }, () => []); mix(n).forEach((x, i) => t[i % t.length].push(x)); $('#t-r').innerHTML = `<div class="teams">${t.map((x, i) => `<div><h3>Команда ${i + 1}</h3>${x.map(esc).join('<br>')}</div>`).join('')}</div>`; tone(600, .25); };
    $('#t-one').onclick = () => { const n = names(); if (n.length < 2) return void ($('#t-r').innerHTML = need); $('#t-r').innerHTML = `<p class="big">${esc(mix(n)[0])}</p>`; tone(600, .25); };
    $('#t-go').click();
  },

  taimer(el) {
    let total = 300;
    el.innerHTML = `<div class="clock" style="font-size:clamp(84px,20vw,220px)">5:00</div><div class="row"><button class="btn" id="c-go">Старт</button><button class="btn line" id="c-0">Сначала</button></div><div class="row">${[1, 3, 5, 7, 10, 15, 20].map(m => `<button class="chip" data-m="${m}" aria-pressed="${m === 5}">${m} мин</button>`).join('')}</div>`;
    const c = el.querySelector('.clock'), go = el.querySelector('#c-go');
    const cd = countdown(total, s => { c.textContent = mmss(s); c.classList.toggle('end', s <= 10); }, () => { gong(); go.textContent = 'Старт'; });
    go.onclick = () => { if (cd.on) { cd.stop(); go.textContent = 'Продолжить'; } else { if (!cd.left) cd.set(total); cd.start(); go.textContent = 'Пауза'; } };
    el.querySelector('#c-0').onclick = () => { cd.set(total); go.textContent = 'Старт'; };
    el.onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; total = b.dataset.m * 60; cd.set(total); go.textContent = 'Старт'; el.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    return () => { cd.stop(); el.onclick = null; };
  }
};

/* Картинки на карточках игр */
const PIC = {
  snezhok: '<circle cx="100" cy="82" r="54" fill="#fff"/><path d="M56 113a54 54 0 0 0 96-46 60 60 0 0 1-96 46z" fill="#c4d9ee"/><circle cx="40" cy="112" r="22" fill="#fff"/><circle cx="170" cy="120" r="13" fill="#fff"/><path d="M4 140h192" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  koleso: '<circle cx="100" cy="78" r="66" fill="#fffdf8"/><path d="M100 78V18a60 60 0 0 1 52 30z" fill="#f2994a"/><path d="M100 78l52 30a60 60 0 0 1-52 30z" fill="#e0716c"/><path d="M100 78l-52 30a60 60 0 0 1 0-60z" fill="#5bb974"/><circle cx="100" cy="78" r="13" fill="#1b2a38"/><path d="M88 2h24l-12 24z" fill="#1b2a38"/>',
  krokodil: '<path d="M10 92c28-34 58-42 88-38l12-16 16 14 58 14c10 3 10 14 0 16l-60 6 60 10c9 2 8 14-1 15l-70 4c-34 4-74-2-103-25z" fill="#a9dfb8"/><path d="M130 88l7 9 7-8 7 9 7-7 7 9 7-6" fill="none" stroke="#fff" stroke-width="5"/><circle cx="112" cy="53" r="7" fill="#1b2a38"/><path d="M54 112l-6 20h20l4-16M96 116l-2 18h20l2-18" fill="#a9dfb8"/>',
  melodiya: '<rect x="18" y="72" width="28" height="66" rx="8" fill="#5b93e0"/><rect x="52" y="58" width="28" height="80" rx="8" fill="#a9dfb8"/><rect x="86" y="44" width="28" height="94" rx="8" fill="#f5cf6b"/><rect x="120" y="30" width="28" height="108" rx="8" fill="#f2994a"/><rect x="154" y="16" width="28" height="122" rx="8" fill="#e0716c"/>',
  pary: '<rect x="34" y="22" width="74" height="104" rx="13" fill="#1b2a38" transform="rotate(-9 70 74)"/><path d="M70 50l7 16 18 2-13 12 4 17-16-9-15 9 4-17-13-12 17-2z" fill="#f2994a" transform="rotate(-9 70 74)"/><rect x="98" y="24" width="74" height="104" rx="13" fill="#fffdf8" transform="rotate(8 135 76)"/><text x="135" y="88" font-family="Rubik" font-weight="700" font-size="42" text-anchor="middle" fill="#bf3f3d" transform="rotate(8 135 76)">12</text>',
  viktorina: '<path d="M30 16h140a16 16 0 0 1 16 16v68a16 16 0 0 1-16 16H92l-30 26v-26H30a16 16 0 0 1-16-16V32a16 16 0 0 1 16-16z" fill="#fffdf8"/><path d="M80 52c0-26 42-26 42 0 0 16-21 15-21 30" fill="none" stroke="#bf3f3d" stroke-width="12" stroke-linecap="round"/><circle cx="101" cy="100" r="8" fill="#bf3f3d"/>',
  professii: '<circle cx="100" cy="76" r="38" fill="#ffd9b0"/><path d="M42 150c4-36 30-40 58-40s54 4 58 40z" fill="#fffdf8"/><path d="M54 62c0-60 92-60 92 0z" fill="#f2994a"/><rect x="44" y="56" width="112" height="12" rx="6" fill="#d97a27"/><rect x="92" y="14" width="16" height="42" rx="6" fill="#ffc08a"/><circle cx="87" cy="82" r="4.500" fill="#1b2a38"/><circle cx="113" cy="82" r="4.500" fill="#1b2a38"/><path d="M88 96q12 9 24 0" fill="none" stroke="#1b2a38" stroke-width="4" stroke-linecap="round"/>',
  komandy: '<g fill="#f2994a"><circle cx="40" cy="50" r="17"/><path d="M14 112c0-52 52-52 52 0z"/></g><g fill="#fffdf8"><circle cx="160" cy="50" r="17"/><path d="M134 112c0-52 52-52 52 0z"/></g><g fill="#f5cf6b"><circle cx="100" cy="40" r="19"/><path d="M71 110c0-58 58-58 58 0z"/></g><path d="M26 130h148" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 15"/>',
  taimer: '<rect x="88" y="4" width="24" height="18" rx="5" fill="#1b2a38"/><circle cx="100" cy="82" r="60" fill="#1b2a38"/><circle cx="100" cy="82" r="47" fill="#fffdf8"/><path d="M100 82V44a38 38 0 0 1 33 57z" fill="#bf3f3d"/><circle cx="100" cy="82" r="7" fill="#1b2a38"/>'
};
