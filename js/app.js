{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  heart: ico('<path d="M12 20S3.500 15 3.500 8.900C3.500 4.500 9.500 3 12 7.500 14.500 3 20.500 4.500 20.500 8.900 20.500 15 12 20 12 20z"/>'), plus: ico('<path d="M12 5v14M5 12h14"/>'), check: ico('<path d="M5 13l4.500 4.500L19 7"/>'),
  up: ico('<path d="M12 19V5M6 11l6-6 6 6"/>'), down: ico('<path d="M12 5v14M6 13l6 6 6-6"/>'), x: ico('<path d="M6 6l12 12M18 6L6 18"/>')
};
/* Рисунки рубрик */
const ART = {
  znak: '<g fill="#ffffff"><circle cx="42" cy="48" r="13" opacity=".55"/><path d="M20 98c0-42 44-42 44 0z" opacity=".55"/><circle cx="96" cy="48" r="13" opacity=".55"/><path d="M74 98c0-42 44-42 44 0z" opacity=".55"/><circle cx="69" cy="38" r="16"/><path d="M42 100c0-54 54-54 54 0z"/></g>',
  ktd: '<path d="M8 34q56 40 118-8" fill="none" stroke="#1b2a38" stroke-width="3"/><path d="M22 41l22 9-16 20zM50 51h24L62 74zM82 48l22-9-3 25z" fill="#1b2a38"/><path d="M66 78l6 13 14 1-11 10 4 14-13-8-12 8 4-14-11-10 14-1z" fill="#fff3e2"/>',
  patr: '<path d="M70 18c5 21 27 25 21 51-3 13-13 18-21 18s-20-5-21-20c0-12 9-14 9-26 7 3 9 8 9 13 5-10 6-22 3-36z" fill="#ffc08a"/><path d="M70 50c3 11 12 14 9 25-2 6-6 8-10 8s-9-3-9-10c0-8 8-11 10-23z" fill="#fff6e8"/><path d="M36 92h68l9 14H27z" fill="#fff" opacity=".9"/><path d="M44 86h52v6H44z" fill="#fff" opacity=".55"/>',
  tvor: '<path d="M58 28l46-10v56" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="M58 28v58" stroke="#fff" stroke-width="8"/><ellipse cx="47" cy="88" rx="16" ry="12" fill="#fff" transform="rotate(-18 47 88)"/><ellipse cx="93" cy="77" rx="16" ry="12" fill="#f5cf6b" transform="rotate(-18 93 77)"/><path d="M58 28l46-10v13L58 41z" fill="#fff"/>',
  lider: '<path d="M10 108l40-56 18 23 14-17 40 50z" fill="#fff" opacity=".5"/><path d="M30 108l38-62 40 62z" fill="#fff"/><path d="M68 46V14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M69 14l32 9-32 11z" fill="#f2994a"/>'
};
const art = c => `<svg class="art" viewBox="0 0 130 124" aria-hidden="true">${ART[c]}</svg>`;
const paint = c => `--c:var(--${c});--ct:${c === 'ktd' ? '#1b2a38' : '#fff'}`;
const PROJ = {
  problem: [['<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>', 'Сценарии разбросаны', 'Игры и сценарии приходится искать по десяткам сайтов, групп и старых тетрадей.'], ['<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>', 'Не хватает времени', 'Подготовка к одному делу занимает целый вечер, а проводить их нужно постоянно.'], ['<path d="M12 4l9.500 16h-19zM12 10v4M12 17v.1"/>', 'Опыт теряется', 'Удачные находки остаются в голове одного педагога и не доходят до коллег и детей.']],
  plus: [['<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>', 'Всегда под рукой', 'Открывается с телефона прямо в зале или в лагере.'], ['<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>', 'Экономит время', 'Сценарий уже готов, остаётся только провести.'], ['<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>', 'Удобный поиск', 'По возрасту, длительности и числу участников.'], ['<path d="M13 2.500L5 14h6l-1 7.500L19 10h-6.500z"/>', 'Живой', 'Новое мероприятие добавляется за несколько минут.'], ['<circle cx="8.500" cy="8" r="3.500"/><circle cx="17" cy="9" r="2.500"/><path d="M2.500 20c0-8 12-8 12 0M16 14c4 0 5.500 3 5.500 6"/>', 'Для детей тоже', 'Актив сам выбирает и готовит дело, растёт самостоятельность.'], ['<path d="M4 8h16v12H4zM8 8V6a4 4 0 0 1 8 0v2"/>', 'Работает без интернета', 'Копию сайта можно открыть с флешки, даже когда нет сети.']]
};
for (const k in PROJ) $('#' + k).innerHTML = PROJ[k].map(([d, h, t]) => `<div>${ico(d).replace('<svg', '<svg class="i"')}<h3>${h}</h3><p>${t}</p></div>`).join('');

/* ---------- состояние ---------- */
let mine = store.get('mine', []), fav = store.get('fav', []), plan = store.get('plan', []);
const all = () => [...EVENTS, ...mine], find = id => all().find(e => e.id === id);
plan = plan.filter(find);
const range = ([a, b]) => a === b ? a : a + '–' + b;
let tt; const toast = t => { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => e.hidden = true, 2600); };
/* navigator.clipboard есть только на https, а по IP сайт открывается по http — поэтому запасной способ */
async function copy(text) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch (e2) { /* ниже сообщим */ } t.remove();
  }
  toast(ok ? 'Скопировано' : 'Браузер не дал скопировать. Выделите текст вручную');
}
const top_ = window.self === window.top;

const AGE = [['', 'Любой'], ['8', '7–9 лет'], ['11', '10–12 лет'], ['14', '13–14 лет'], ['16', '15–17 лет']];
const TIME = [['', 'Любое'], ['20', 'до 20 мин'], ['30', 'до 30 мин'], ['45', 'до 45 мин'], ['60', 'до часа']];
const PPL = [['', 'Любое число'], ['6', '5–7'], ['12', '8–15'], ['20', '16–25'], ['30', '26 и больше']];
const fill = (id, o) => $(id).innerHTML = o.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
for (const p of ['p', 'f']) { fill(`#${p}-age`, AGE); fill(`#${p}-time`, TIME); fill(`#${p}-people`, PPL); }
fill('#a-age', AGE); fill('#n-cat', Object.entries(CATS).map(([k, c]) => [k, c.name]));

/* ---------- главная ---------- */
const deckIds = ['snezhnyi-kom', 'gimn-otryada', 'imya-na-tablichke', 'osennii-kaleidoskop', 'bumazhnaya-bashnya', 'multfilm', 'pautina', 'teatr-ekspromt'];
$('#deck').innerHTML = deckIds.map((id, i) => { const e = find(id); return `<a class="dcard" href="#m-${id}" data-p="${Math.min(i, 3)}" style="${paint(e.cat)}"${i ? ' tabindex="-1" aria-hidden="true"' : ''}>${art(e.cat)}<span>${CATS[e.cat].short}</span><h3>${e.title}</h3><p>${e.lead}</p><p><b>${range(e.age)} лет, ${e.time} минут</b></p></a>`; }).join('');
let dq = $$('.dcard');
$('#deal').onclick = () => {
  const f = dq.shift(); f.classList.add('out'); setTimeout(() => f.classList.remove('out'), 420); dq.push(f);
  dq.forEach((c, i) => { c.dataset.p = Math.min(i, 3); if (i) { c.tabIndex = -1; c.setAttribute('aria-hidden', 'true'); } else { c.removeAttribute('tabindex'); c.removeAttribute('aria-hidden'); } });
};
$('#rubs').innerHTML = Object.entries(CATS).map(([k, c]) => `<a class="rub" href="#r-${k}" style="${paint(k)}">${art(k)}<h3>${c.name}</h3><p>${c.text}</p></a>`).join('') + `<a class="rub" href="#dobavit"><h3>+ Новые идеи</h3><p>Банк пополняют педагоги и сами дети. Добавьте своё мероприятие</p></a>`;
$('#pick').onsubmit = e => { e.preventDefault(); F.cat = ''; $('#f-q').value = ''; for (const k of ['age', 'time', 'people']) $('#f-' + k).value = $('#p-' + k).value; go('katalog'); };

/* ---------- каталог ---------- */
const F = { cat: '' };
/* В общем списке рубрики чередуются, свои мероприятия идут первыми */
const mixed = () => { const g = Object.keys(CATS).map(c => EVENTS.filter(e => e.cat === c)), out = [...mine]; for (let i = 0; g.some(x => x[i]); i++) g.forEach(x => x[i] && out.push(x[i])); return out; };
const btns = e => `<button class="icon${fav.includes(e.id) ? ' on' : ''}" data-fav="${e.id}" aria-pressed="${fav.includes(e.id)}" aria-label="В избранное: ${esc(e.title)}">${I.heart}</button><button class="icon${plan.includes(e.id) ? ' on' : ''}" data-plan="${e.id}" aria-pressed="${plan.includes(e.id)}" aria-label="В план занятия: ${esc(e.title)}">${plan.includes(e.id) ? I.check : I.plus}</button>`;
const card = e => `<article class="card" style="${paint(e.cat)}"><div class="top">${CATS[e.cat].short}${e.mine ? ', моё' : ''}${art(e.cat)}</div><div class="body"><h3><a href="#m-${e.id}">${esc(e.title)}</a></h3><p>${esc(e.lead)}</p><div class="meta"><span>${range(e.age)} лет</span><span>${e.time} мин</span><span>${range(e.people)} чел.</span></div></div><div class="acts"><a class="btn" href="#p-${e.id}">Провести</a>${btns(e)}</div></article>`;
function list() {
  const q = $('#f-q').value.trim().toLowerCase().replace(/ё/g, 'е'), a = +$('#f-age').value, t = +$('#f-time').value, p = +$('#f-people').value;
  const r = (F.cat ? all() : mixed()).filter(e => (!F.cat || (F.cat === 'fav' ? fav.includes(e.id) : e.cat === F.cat)) && (!a || (e.age[0] <= a && a <= e.age[1])) && (!t || e.time <= t) && (!p || (e.people[0] <= p && p <= e.people[1]))
    && (!q || q.split(/\s+/).every(w => [e.title, e.lead, e.goal, CATS[e.cat].name, ...e.props, ...e.steps.flat()].join(' ').toLowerCase().replace(/ё/g, 'е').includes(w))));
  $('#f-cat').innerHTML = [['', 'Все'], ...Object.entries(CATS).map(([k, c]) => [k, c.short]), ['fav', `Избранное${fav.length ? ' ' + fav.length : ''}`]].map(([k, n]) => `<button class="chip" data-c="${k}" aria-pressed="${k === F.cat}">${n}</button>`).join('');
  $('#count').textContent = r.length ? 'Найдено: ' + plural(r.length, 'мероприятие', 'мероприятия', 'мероприятий') : '';
  $('#f-reset').hidden = !(q || a || t || p || F.cat);
  $('#list').innerHTML = r.map(card).join('') || `<div class="empty" style="grid-column:1/-1"><h3>${F.cat === 'fav' && !fav.length ? 'В избранном пока пусто' : 'Под такие условия ничего нет'}</h3><p>${F.cat === 'fav' && !fav.length ? 'Нажмите на сердечко на карточке, и она появится здесь.' : 'Увеличьте время или уберите один из фильтров.'}</p></div>`;
}
for (const k of ['q', 'age', 'time', 'people']) $('#f-' + k).addEventListener('input', list);
$('#f-cat').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; F.cat = b.dataset.c; if (location.hash !== '#katalog') history.replaceState(null, '', '#katalog'); list(); $(`#f-cat [data-c="${F.cat}"]`).focus(); };
$('#f-reset').onclick = () => { F.cat = ''; for (const k of ['q', 'age', 'time', 'people']) $('#f-' + k).value = ''; list(); };
addEventListener('claude:export', e => e.detail.setRows('#list', all().map(x => ({ Название: x.title, Рубрика: CATS[x.cat].name, Возраст: range(x.age), Минут: x.time, Ребят: range(x.people), Цель: x.goal }))));

document.addEventListener('click', e => {
  const b = e.target.closest('[data-fav],[data-plan]'); if (!b) return;
  const f = 'fav' in b.dataset, id = b.dataset.fav || b.dataset.plan, arr = f ? fav : plan, i = arr.indexOf(id);
  i < 0 ? arr.push(id) : arr.splice(i, 1); store.set(f ? 'fav' : 'plan', arr); badge();
  toast(f ? (i < 0 ? 'Добавлено в избранное' : 'Убрано из избранного') : (i < 0 ? 'Добавлено в план занятия' : 'Убрано из плана'));
  if (!$('#v-katalog').hidden) { list(); const n = $(`#list [data-${f ? 'fav' : 'plan'}="${id}"]`); n && n.focus(); } else if (!$('#v-event').hidden) { b.textContent = label(f, id); }
});
const label = (f, id) => f ? (fav.includes(id) ? 'Убрать из избранного' : 'В избранное') : (plan.includes(id) ? 'Убрать из плана' : 'В план занятия');
const badge = () => { const n = $('#planN'); n.hidden = !plan.length; n.textContent = plan.length; };

/* ---------- сценарий: разбор и показ ---------- */
const KIND = { '>': ['say', 'Говорите'], '-': ['do', 'Делайте'], '?': ['fix', 'Если что-то не так'], '*': ['mat', 'Готовый материал'] };
const parse = t => t.split('\n').map(x => x.trim()).filter(Boolean).map(x => KIND[x[0]] && x[1] === ' ' ? [x[0], x.slice(2)] : ['-', x]);
/* Возвращает блоки: по одному на этап и последний — слова на прощание */
const script = e => SCRIPTS[e.id] ? SCRIPTS[e.id].trim().split(/\n===\n/).map(parse) : [...e.steps.map(s => parse(s[2])), []];
const lineIn = ([k, t]) => { if (k !== '*') return `<p>${esc(t)}</p>`; const i = t.indexOf(': '), l = t.slice(i + 2).split(' | '); return `<p><b>${esc(t.slice(0, i))}</b></p><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; };
/* Подпись «Говорите» ставим один раз на группу одинаковых строк */
const lines = (b, tap) => b.map((l, i) => { const [c, n] = KIND[l[0]], h = !i || b[i - 1][0] !== l[0] ? `<span class="who">${n}</span>` : ''; return `<div class="ln ${c}">${h}${tap ? `<button type="button" class="tap" aria-pressed="false">${lineIn(l).replace(/<(\/?)(p|ul|li)>/g, (m, a, g) => `<${a}span${a ? '' : ` class="${g}"`}>`)}</button>` : lineIn(l)}</div>`; }).join('');
const lineText = ([k, t]) => k === '>' ? '— ' + t : k === '-' ? `(${t})` : k === '?' ? '[Если что-то не так] ' + t : t.replace(' | ', '\n   • ').replaceAll(' | ', '\n   • ');

/* ---------- страница мероприятия ---------- */
const asText = e => [e.title, `${CATS[e.cat].name}. ${range(e.age)} лет, ${e.time} минут, ${range(e.people)} человек`, '', 'Цель: ' + e.goal, 'Реквизит: ' + (e.props.join(', ') || 'не нужен'), ...(e.prep ? ['Подготовка: ' + e.prep] : []), '', 'СЦЕНАРИЙ', ...e.steps.flatMap(([m, n], i) => ['', `${i + 1}. ${n} (${m} мин)`, ...script(e)[i].map(lineText)]), ...(e.reflect.length ? ['', 'Рефлексия:', ...e.reflect.map(r => '— ' + r)] : []), ...(script(e).at(-1).length ? ['', 'На прощание:', ...script(e).at(-1).map(lineText)] : []), ...(e.tips ? ['', 'Совет: ' + e.tips] : []), ...(e.vary ? ['Вариант: ' + e.vary] : []), ...(e.url ? ['Материалы: ' + e.url] : [])].join('\n');
const bar = e => `<div class="bar" aria-hidden="true">${e.steps.map(s => `<i style="flex:${s[0]}"></i>`).join('')}</div>`;
function event(id) {
  const e = find(id), v = $('#v-event'); if (!e) return go('katalog');
  const g = GAMES.find(x => x.id === e.game);
  v.innerHTML = `<div style="${paint(e.cat)}"><div class="ehead"><div class="wrap">${art(e.cat)}<div class="in"><a class="back" href="#r-${e.cat}">${CATS[e.cat].name}</a><h1>${esc(e.title)}</h1><p>${esc(e.lead)}</p>
    <div class="facts"><div><b>${range(e.age)}</b>лет</div><div><b>${e.time}</b>минут</div><div><b>${range(e.people)}</b>человек</div></div>
    <div class="row"><button class="btn" id="e-run" style="background:var(--navy);color:#fff">Начать проведение</button><button class="btn line" data-plan="${e.id}">${label(false, e.id)}</button><button class="btn line" data-fav="${e.id}">${label(true, e.id)}</button></div></div></div></div>
    <div class="wrap ebody"><div>
      <section><h2>Цель</h2><p>${esc(e.goal)}</p></section>
      ${e.prep ? `<section><h2>Подготовка</h2><p>${esc(e.prep)}</p></section>` : ''}
      <section><h2>Сценарий</h2>${bar(e)}<ol class="flow">${e.steps.map(([m, n, t], i) => `<li><div class="min">${m}<small>мин</small></div><div><h3>${esc(n)}</h3>${SCRIPTS[e.id] ? `<p class="gist">${esc(t)}</p>` : ''}${lines(script(e)[i])}</div></li>`).join('')}</ol></section>
      ${e.reflect.length ? `<section><h2>Рефлексия</h2><ul>${e.reflect.map(r => `<li>${esc(r)}</li>`).join('')}</ul></section>` : ''}
      ${script(e).at(-1).length ? `<section><h2>Слова на прощание</h2>${lines(script(e).at(-1))}</section>` : ''}
      ${e.vary ? `<section><h2>Другой вариант</h2><p>${esc(e.vary)}</p></section>` : ''}
    </div><aside>
      <div class="box"><h3>Реквизит</h3>${e.props.length ? `<ul class="checks">${e.props.map((p, i) => `<li><label class="chk" style="font-weight:400;font-size:16px"><input type="checkbox" id="pr${i}"><span>${esc(p)}</span></label></li>`).join('')}</ul>` : '<p>Не нужен</p>'}</div>
      ${e.tips ? `<div class="box"><h3>Совет ведущему</h3><p>${esc(e.tips)}</p></div>` : ''}
      ${e.url ? `<div class="box"><h3>Материалы</h3><a href="${esc(e.url)}" rel="noopener noreferrer" target="_blank" style="overflow-wrap:anywhere">${esc(e.url)}</a></div>` : ''}
      ${g ? `<div class="box game"><h3>${g.title}</h3><p>${g.text}</p><a class="btn" href="#igra-${g.id}">Открыть игру</a></div>` : ''}
      <div class="row noprint" style="margin-top:16px"><button class="btn line" id="e-copy">Скопировать текст</button>${top_ ? '<button class="btn line" id="e-print">Распечатать</button>' : ''}${e.mine ? '<button class="btn line" id="e-del">Удалить</button>' : ''}</div>
    </aside></div></div>`;
  $('#e-run').onclick = () => go('p-' + e.id); $('#e-copy').onclick = () => copy(asText(e));
  if (top_) $('#e-print').onclick = () => print();
  const d = $('#e-del'); if (d) d.onclick = () => { if (!d.dataset.y) { d.dataset.y = 1; d.textContent = 'Точно удалить?'; return; } mine = mine.filter(x => x.id !== e.id); store.set('mine', mine); plan = plan.filter(x => x !== e.id); store.set('plan', plan); fav = fav.filter(x => x !== e.id); store.set('fav', fav); badge(); go('katalog'); toast('Мероприятие удалено'); };
}

/* ---------- режим «Провести» ---------- */
let stopRun = () => {}, lock = null;
/* list — мероприятия подряд (одно или весь план занятия) */
function run(list) {
  const d = $('#run'); let k = 0, i = -1, cd;
  try { navigator.wakeLock && navigator.wakeLock.request('screen').then(l => lock = l).catch(() => {}); } catch (e) { /* экран погаснет по настройкам телефона */ }
  stopRun = () => { cd && cd.stop(); cd = null; };
  const draw = () => {
    stopRun(); const e = list[k], sc = script(e), n = e.steps.length, pre = i < 0, last = i === n, s = e.steps[i], nx = list[k + 1], g = GAMES.find(x => x.id === e.game);
    const next = pre ? 'Начать' : last ? (nx ? 'Следующее мероприятие' : 'Завершить') : i === n - 1 ? 'К обсуждению' : 'Дальше';
    d.innerHTML = `<div class="in"><div class="topline"><div><b>${esc(e.title)}</b><span>${pre ? 'Перед началом' : last ? 'Обсуждение и финал' : `Этап ${i + 1} из ${n}`}</span></div>${pre || last ? '' : `<div class="clock">${mmss(s[0] * 60)}</div><button class="btn line" id="p">Пауза</button>`}<button class="icon dark" id="x" aria-label="Закончить и закрыть">${I.x}</button>
      <div class="bar" aria-hidden="true">${e.steps.map((x, q) => `<i class="${q < i ? 'done' : q === i ? 'now' : ''}" style="flex:${x[0]}"></i>`).join('')}</div></div>
      <div class="stage">${pre ? `<h2>Всё готово?</h2>${e.prep ? `<div class="ln do"><span class="who">Подготовьте</span><p>${esc(e.prep)}</p></div>` : ''}${e.props.length ? `<div class="ln mat"><span class="who">Соберите реквизит</span>${e.props.map((p, q) => `<label class="chk"><input type="checkbox" id="rp${q}"><span>${esc(p)}</span></label>`).join('')}</div>` : ''}${e.tips ? `<div class="ln fix"><span class="who">Важно помнить</span><p>${esc(e.tips)}</p></div>` : ''}<p class="how">Дальше сайт поведёт по этапам. <b>Крупный текст</b> читайте вслух. Нажмите на строку, когда её прошли, и она станет бледной.</p>`
      : last ? `<h2>Обсудите с ребятами</h2><div class="ln say"><span class="who">Спросите</span>${(e.reflect.length ? e.reflect : ['Что понравилось больше всего?', 'Что сделаем иначе в следующий раз?']).map(r => `<button type="button" class="tap" aria-pressed="false"><span class="p">${esc(r)}</span></button>`).join('')}</div><div class="ln do"><span class="who">Делайте</span><p>Не торопите с ответом. Если молчат, ответьте первыми сами. Говорить никого не заставляйте.</p></div>${sc[n].length ? `<h2 style="margin-top:20px">Слова на прощание</h2>${lines(sc[n], true)}` : ''}`
      : `<h2>${esc(s[1])}</h2>${lines(sc[i], true)}${g ? `<p class="how">Игра к этому мероприятию: <a href="#igra-${g.id}" target="_blank" rel="noopener">${g.title}</a></p>` : ''}`}</div>
      <div class="foot"><button class="btn line" id="b"${pre && !k ? ' disabled' : ''}>Назад</button><span class="nxt">${pre || last ? (last && nx ? 'Дальше: ' + esc(nx.title) : '') : i < n - 1 ? 'Дальше: ' + esc(e.steps[i + 1][1]) : ''}</span><button class="btn" id="n">${next}</button></div></div>`;
    d.scrollTop = 0;
    $('#x').onclick = () => d.close();
    $('#b').onclick = () => { if (i < 0) { k--; i = list[k].steps.length; } else i--; draw(); };
    $('#n').onclick = () => { if (!last) i++; else if (nx) { k++; i = -1; } else { d.close(); return toast('Готово! Мероприятие проведено'); } draw(); };
    if (!pre && !last) {
      const c = d.querySelector('.clock'), p = $('#p');
      cd = countdown(s[0] * 60, t => { c.textContent = mmss(t); c.classList.toggle('end', t <= 30); }, () => { gong(); p.disabled = true; });
      cd.start(); p.onclick = () => { if (cd.on) { cd.stop(); p.textContent = 'Продолжить'; } else { cd.start(); p.textContent = 'Пауза'; } };
    }
    $('#n').focus({ preventScroll: true });
  };
  d.onclick = ev => { const t = ev.target.closest('.tap'); if (t) t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true'); };
  d.onclose = () => { stopRun(); if (lock) { lock.release().catch(() => {}); lock = null; } if (location.hash.startsWith('#p-')) history.replaceState(null, '', '#m-' + location.hash.slice(3)); };
  if (!d.open) d.showModal(); draw();
}

/* ---------- игры ---------- */
$('#games').innerHTML = GAMES.map(g => `<a class="gcard" href="#igra-${g.id}"><div class="pic" style="background:var(--${g.cat})"><svg viewBox="0 0 200 150" aria-hidden="true">${PIC[g.id]}</svg></div><div class="t"><h3>${g.title}</h3><p>${g.text}</p><small>${g.who}</small></div></a>`).join('');
let stopGame = null;
function game(id) {
  const g = GAMES.find(x => x.id === id); if (!g) return go('igry');
  const ev = EVENTS.filter(e => e.game === id);
  const w = $('#v-game .wrap');
  w.innerHTML = `<a class="back" href="#igry" style="color:var(--orange)">Все игры</a><h1>${g.title}</h1><div class="arena"></div>${ev.length ? `<p class="sub" style="margin-top:22px">Подходит к мероприятиям: ${ev.map(e => `<a href="#m-${e.id}" style="color:#ffc08a">${e.title}</a>`).join(', ')}</p>` : ''}`;
  stopGame = PLAY[id](w.querySelector('.arena')) || null;
}

/* ---------- план занятия ---------- */
$('#p-start').value = store.get('start', '15:00');
const clock = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const dur = m => m < 60 ? m + ' мин' : Math.floor(m / 60) + ' ч' + (m % 60 ? ' ' + m % 60 + ' мин' : '');
const sched = () => { let [h, m] = ($('#p-start').value || '15:00').split(':').map(Number), t = h * 60 + m; return plan.map(id => { const e = find(id), at = clock(t); t += e.time; return { e, at, to: clock(t) }; }); };
function drawPlan() {
  const s = sched(), sum = s.reduce((a, x) => a + x.e.time, 0);
  $('#plist').innerHTML = s.map(({ e, at }, i) => `<div class="pitem"><div class="at">${at}<small>${e.time} мин</small></div><div><a href="#m-${e.id}">${esc(e.title)}</a><div style="color:var(--mute);font-size:15px">${CATS[e.cat].short}. ${esc(e.props.join(', ') || 'Без реквизита')}</div></div><div class="row"><button class="icon" data-mv="-1" data-i="${i}" aria-label="Выше"${i ? '' : ' disabled'}>${I.up}</button><button class="icon" data-mv="1" data-i="${i}" aria-label="Ниже"${i < s.length - 1 ? '' : ' disabled'}>${I.down}</button><button class="icon" data-mv="0" data-i="${i}" aria-label="Убрать">${I.x}</button></div></div>`).join('') || `<div class="empty"><h3>План пока пуст</h3><p>Нажмите «плюс» на карточке в каталоге или попросите сайт собрать план за вас.</p><a class="btn" href="#katalog">Открыть каталог</a></div>`;
  $('#ptotal').textContent = dur(sum); $('#pend').textContent = s.length ? 'Закончите в ' + s[s.length - 1].to : 'Добавьте мероприятия';
  for (const b of ['run', 'copy', 'print', 'clear']) $('#p-' + b).disabled = !s.length;
  badge();
}
const savePlan = () => { store.set('plan', plan); drawPlan(); };
$('#plist').onclick = e => { const b = e.target.closest('[data-mv]'); if (!b) return; const i = +b.dataset.i, m = +b.dataset.mv; if (!m) plan.splice(i, 1); else [plan[i], plan[i + m]] = [plan[i + m], plan[i]]; savePlan(); const n = $(`#plist [data-i="${i + m}"][data-mv="${m}"]`); n && !n.disabled && n.focus(); };
$('#p-start').oninput = e => { store.set('start', e.target.value); drawPlan(); };
$('#p-copy').onclick = () => copy('План занятия\n' + sched().map(x => `${x.at}–${x.to}  ${x.e.title}. Реквизит: ${x.e.props.join(', ') || 'не нужен'}`).join('\n'));
$('#p-print').hidden = !top_; $('#p-print').onclick = () => print();
$('#p-run').onclick = () => run(plan.map(find));
$('#p-clear').onclick = () => { plan = []; savePlan(); };
$('#auto').onsubmit = ev => {
  ev.preventDefault(); const a = +$('#a-age').value, max = +$('#a-time').value;
  const pool = mix(EVENTS).filter(e => !a || (e.age[0] <= a && a <= e.age[1])); const out = []; let left = max;
  const take = f => { const e = pool.find(x => !out.includes(x) && x.time <= left && f(x)); if (e) { out.push(e); left -= e.time; } return e; };
  take(e => e.cat === 'znak' && e.time <= 30); // начинаем с разогрева
  while (take(e => !out.some(o => o.cat === e.cat))); while (take(() => true));
  plan = out.map(e => e.id); savePlan(); toast(out.length ? 'План собран' : 'Для этого возраста ничего не подошло');
};

/* ---------- добавить своё ---------- */
const FI = ['title', 'cat', 'a1', 'a2', 'p1', 'p2', 'goal', 'props', 'ref', 'url'];
const stp = ([m, n, t] = ['', '', '']) => { const d = document.createElement('div'); d.className = 'stp'; d.innerHTML = `<input type="number" min="1" max="300" inputmode="numeric" placeholder="Мин" aria-label="Минуты"><input placeholder="Название этапа" aria-label="Название этапа" maxlength="80"><button type="button" class="icon" aria-label="Убрать этап">${I.x}</button><textarea placeholder="Что говорить и делать" aria-label="Что говорить и делать"></textarea>`; const f = d.querySelectorAll('input,textarea'); f[0].value = m; f[1].value = n; f[2].value = t; d.querySelector('button').onclick = () => { if ($$('.stp').length > 1) { d.remove(); draft(); } else toast('Нужен хотя бы один этап'); }; $('#stps').append(d); };
const steps = () => $$('.stp').map(d => [...d.querySelectorAll('input,textarea')].map(f => f.value.trim()));
const draft = () => store.set('draft', { f: FI.map(k => $('#n-' + k).value), s: steps() });
const dr = store.get('draft', null); if (dr) { FI.forEach((k, i) => $('#n-' + k).value = dr.f[i]); dr.s.forEach(stp); } else { stp(['3', 'Объяснить правила', '']); stp(); }
$('#stpadd').onclick = () => { stp(); draft(); }; $('#addf').oninput = draft;
$('#addf').onsubmit = ev => {
  ev.preventDefault(); const v = k => $('#n-' + k).value.trim(), er = $('#n-err'), s = steps().filter(x => x.some(Boolean));
  let url = ''; if (v('url')) try { const u = new URL(v('url')); if (/^https?:$/.test(u.protocol)) url = u.href; } catch (e) { /* проверим ниже */ }
  const bad = !v('title') ? ['title', 'Впишите название.'] : !(+v('a1') > 0 && +v('a1') <= +v('a2')) ? ['a1', 'Проверьте возраст: первое число не больше второго.'] : !(+v('p1') > 0 && +v('p1') <= +v('p2')) ? ['p1', 'Проверьте число ребят: первое число не больше второго.'] : !v('goal') ? ['goal', 'Впишите цель одной фразой.'] : !s.length || s.some(x => !(+x[0] > 0) || !x[1]) ? ['', 'У каждого этапа должны быть минуты и название.'] : v('url') && !url ? ['url', 'Ссылка должна начинаться с http:// или https://.'] : null;
  er.hidden = !bad; if (bad) { er.textContent = bad[1]; if (bad[0]) $('#n-' + bad[0]).focus(); return; }
  const st = s.map(x => [Math.round(+x[0]) || 1, x[1], x[2]]);
  const e = { id: 'moe-' + Date.now().toString(36), mine: true, cat: v('cat'), title: v('title'), lead: v('goal'), age: [+v('a1'), +v('a2')], people: [+v('p1'), +v('p2')], time: st.reduce((a, x) => a + x[0], 0), goal: v('goal'), props: v('props').split(',').map(x => x.trim()).filter(Boolean), prep: '', steps: st, reflect: v('ref').split('\n').map(x => x.trim()).filter(Boolean), tips: '', vary: '', url };
  mine.push(e); const ok = store.set('mine', mine); store.del('draft'); $('#addf').reset(); $('#stps').innerHTML = ''; stp(); go('m-' + e.id); toast(ok ? 'Мероприятие сохранено' : 'Браузер не разрешил сохранить: карточка исчезнет после закрытия');
};

/* ---------- QR-код ---------- */
const qr = () => {
  const u = $('#qr-url').value.trim(), b = $('#qrbox');
  if (!u) return void (b.textContent = 'Здесь появится код');
  try { qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'] || (s => [...new TextEncoder().encode(s)]); const q = qrcode(0, 'M'); q.addData(u); q.make(); b.innerHTML = q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); } catch (e) { b.textContent = 'Адрес слишком длинный'; }
};
if (top_ && /^http/.test(location.protocol)) $('#qr-url').value = location.href.split('#')[0];
$('#qr-url').oninput = qr; qr();
if (AUTHOR) { $('#author').textContent = AUTHOR; $('#author').hidden = false; }

/* ---------- переходы между разделами ---------- */
const VIEWS = ['home', 'katalog', 'igry', 'plan', 'dobavit', 'o-proekte'], NAMES_ = { katalog: 'Каталог', igry: 'Игротека', plan: 'План занятия', dobavit: 'Добавить', 'o-proekte': 'О проекте' };
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
function route() {
  let h = location.hash.slice(1) || 'home', v = h, nav = h;
  if (stopGame) { stopGame(); stopGame = null; } if ($('#run').open) $('#run').close();
  if (/^[mp]-/.test(h)) { v = 'event'; nav = 'katalog'; } else if (h.startsWith('igra-')) { v = 'game'; nav = 'igry'; }
  else if (h.startsWith('r-') && CATS[h.slice(2)]) { F.cat = h.slice(2); v = nav = 'katalog'; } else if (!VIEWS.includes(h)) v = nav = 'home';
  $$('.view').forEach(x => x.hidden = x.id !== 'v-' + v);
  $$('nav a').forEach(a => a.getAttribute('href') === '#' + nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false');
  let t = NAMES_[nav] || '';
  if (v === 'katalog') list(); if (v === 'plan') drawPlan();
  if (v === 'event') { event(h.slice(2)); t = (find(h.slice(2)) || {}).title || t; } if (v === 'game') { game(h.slice(5)); t = (GAMES.find(g => g.id === h.slice(5)) || {}).title || t; }
  if (h.startsWith('p-') && find(h.slice(2))) run([find(h.slice(2))]);
  document.title = (t ? t + ' | ' : '') + 'Банк мероприятий'; scrollTo(0, 0);
}
$('#burger').onclick = () => $('#burger').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
addEventListener('hashchange', route); badge(); route();
}
