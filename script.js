const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const OUT = 'cubic-bezier(.23,1,.32,1)', INOUT = 'cubic-bezier(.77,0,.175,1)';
const wait = ms => new Promise(r => setTimeout(r, ms));

// Ejecuta fn una sola vez cuando el elemento entra en pantalla
const onSee = (el, fn, threshold = 0.15) => {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(el); } }, { threshold });
  io.observe(el);
};

/* FORMULARIO: sin servidor, abre el correo del visitante con la solicitud ya escrita.
   Para recibirla directo, pon aquí la dirección de un servicio de formularios. */
const FORM_ENDPOINT = '', FORM_EMAIL = 'info@interlockcommunity.com';
$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, data = Object.fromEntries(new FormData(form)), st = $('.st', form), L = T.form;
  if (!FORM_ENDPOINT) {
    const body = ['name', 'phone', 'email', 'service', 'via', 'message'].filter(k => data[k]).map(k => `${L[k]}: ${data[k]}`).join('\n');
    location.href = `mailto:${FORM_EMAIL}?subject=${encodeURIComponent(L.subject + ': ' + data.name)}&body=${encodeURIComponent(body)}`;
    st.textContent = L.mail;
    return;
  }
  const b = $('button', form);
  b.disabled = true; st.textContent = L.sending;
  try {
    const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw 0;
    form.reset(); st.textContent = L.ok;
  } catch { st.textContent = L.fail; }
  b.disabled = false;
});
// Las burbujas se apartan cuando el formulario está a la vista
// y, en pantallas sin margen lateral, también al bajar; vuelven al subir
const bub = $('.bub'), over = new Set();
let lastY = scrollY, down = false;
const setBub = () => bub.classList.toggle('hid', over.size > 0 || (down && innerWidth < 1360));
const bubIO = new IntersectionObserver(es => { es.forEach(e => over[e.isIntersecting ? 'add' : 'delete'](e.target)); setBub(); }, { threshold: 0.05 });
bubIO.observe($('.cg')); bubIO.observe($('.fb2'));
addEventListener('scroll', () => { if (Math.abs(scrollY - lastY) < 8) return; down = scrollY > lastY && scrollY > 200; lastY = scrollY; setBub(); }, { passive: true });
// Al cambiar de idioma se conserva la sección
$$('.lang a').forEach(a => a.addEventListener('click', () => { a.hash = location.hash; }));

// Menú en celular
const nav = $('.nav'), tog = $('.tog');
const setMenu = open => { nav.classList.toggle('open', open); tog.setAttribute('aria-expanded', open); };
tog.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); tog.focus(); } });

// Pausa general de las animaciones continuas
let paused = false;
const pz = $('.pz');
pz.addEventListener('click', () => {
  paused = !paused;
  document.documentElement.classList.toggle('paused', paused);
  pz.setAttribute('aria-pressed', paused);
  pz.textContent = paused ? T.resume : T.pause;
});
let heroOn = true;
new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; $('.hero').classList.toggle('off', !heroOn); }).observe($('.hero'));

// Titular: recorre los oficios mientras la portada está visible
(async () => {
  if (calm) return;
  const word = $('#word'), job = $('#job');
  const list = T.hero;
  await wait(1800);
  // Las tarjetas empiezan a flotar cuando terminan de entrar
  $$('.cd').forEach((c, i) => { c.classList.add('float'); c.style.animationDelay = '0s'; c.style.animationDuration = 5 + i + 's'; });
  for (let n = 0; ; n = (n + 1) % list.length) {
    while (paused || !heroOn) await wait(300);
    const [w, j] = list[n];
    while (word.textContent.length > 1) { word.textContent = word.textContent.slice(0, -1); await wait(38); }
    await wait(120);
    job.textContent = j;
    job.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 250, easing: OUT });
    for (let i = 1; i <= w.length; i++) { word.textContent = w.slice(0, i); await wait(65); }
    await wait(1300);
  }
})();

// Las tarjetas de la portada siguen al mouse con inercia
if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const hero = $('.hero'), cards = $$('[data-d]');
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const step = () => {
    x += (tx - x) * 0.08; y += (ty - y) * 0.08;
    cards.forEach(c => { c.style.translate = `${(x * c.dataset.d).toFixed(2)}px ${(y * c.dataset.d).toFixed(2)}px`; });
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(step); };
  hero.addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; go(); });
  hero.addEventListener('pointerleave', () => { tx = ty = 0; go(); });
}

// La casa: cada zona muestra sus oficios y lo que podría escribir un cliente
const ZONES = T.zones;
const zones = $$('.z'), pins = $$('.pin'), zlist = $('#zl');
let zone = 0, tour = !calm;
const pick = z => {
  zone = z;
  zones.forEach(g => g.classList.toggle('on', +g.dataset.z === z));
  pins.forEach(p => p.setAttribute('aria-pressed', +p.dataset.z === z));
  $('#zn').textContent = ZONES[z][0];
  zlist.innerHTML = Object.entries(ZONES[z][1]).map(([t, q]) => `<li><b>${t}</b><span>“${q}”</span></li>`).join('');
  if (!calm) [$('#zn'), ...zlist.children].forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateX(40px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 45, easing: OUT, fill: 'backwards' }));
};
const byHand = z => { tour = false; $('.zp').setAttribute('aria-live', 'polite'); if (z !== zone) pick(z); };
[...zones, ...pins].forEach(el => el.addEventListener('click', () => byHand(+el.dataset.z)));
pick(0);
// La casa se arma por piezas y luego se recorre sola hasta que alguien la toca
if (!calm) {
  const from = ['0,-220px', '0,60px', '0,60px', '0,90px', '180px,0', '-180px,0'], order = [5, 2, 1, 3, 0, 4];
  $('.house').classList.add('wait');
  onSee($('.house'), async el => {
    el.classList.remove('wait');
    order.forEach((z, i) => {
      const o = { delay: i * 130, easing: OUT, fill: 'backwards' };
      zones.find(g => +g.dataset.z === z).animate([{ opacity: 0, transform: `translate(${from[z]})` }, { opacity: 1, transform: z ? 'none' : 'translateY(-8px)' }], { ...o, duration: 900 });
      pins[z].animate([{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'none' }], { ...o, delay: 800 + i * 70, duration: 350 });
    });
    $('.hw').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') tour = false; });
    for (let i = 0; i < 6; i++) { await wait(3000); if (!tour) return; if (!paused) pick((zone + 1) % 6); }
  }, 0.3);
}

// Solo se muestran reseñas con estrellas; sin ninguna, la sección y su enlace quedan ocultos
const REVIEWS = T.reviews.filter(r => r.stars > 0);
if (REVIEWS.length) $$('#reviews, [href="#reviews"]').forEach(el => { el.hidden = false; });
const star = on => `<svg viewBox="0 0 24 24"${on ? ' class="on"' : ''}><path d="M12 2.8l2.8 5.9 6.4.9-4.700 4.500 1.200 6.400L12 17.400l-5.700 3.100 1.200-6.400L2.800 9.600l6.400-.9z"/></svg>`;
$('.rvs').innerHTML = REVIEWS.map(r => `<article class="rv1"><div class="stars" role="img" aria-label="${r.stars ? r.stars + ' ' + T.stars : T.unrated}">${[1, 2, 3, 4, 5].map(n => star(n <= r.stars)).join('')}</div><blockquote>${r.text}</blockquote><footer><i aria-hidden="true">${r.name[0]}</i><span><b>${r.name}</b>${r.job}</span></footer></article>`).join('');
$('#year').textContent = new Date().getFullYear();

// Entradas: cada grupo aparece por partes; las fotos se abren
const groups = ['.th > p', '.night .txt > p', '.vh p', '.sc', '.ot > p', '.ab div > p:not(.big)', '.mvc', '.val .big', '.val dl > *', 'details', '.cl2 > p', '.fm', '.rv1', '.ways a', '.fg > *'];
groups.forEach(s => $$(s).forEach((el, i) => {
  el.classList.add('rv');
  if (el.matches('.val dt')) el.style.transform = 'translateX(-60px)';
  if (el.matches('.val dd')) el.style.transform = 'translateX(60px)';
  el.style.transitionDelay = Math.min(i, 7) * 60 + 'ms';
  onSee(el, () => {
    el.classList.add('in2'); el.style.transform = '';
    // Al terminar, se quita la clase para no retrasar hover ni pulsaciones
    setTimeout(() => { el.classList.remove('rv', 'in2'); el.style.transitionDelay = ''; }, 1300);
  }, 0.1);
}));
// Se observa al contenedor: una foto recortada por completo no cuenta como visible
$$('.ab > img').forEach(img => { img.classList.add('op'); onSee(img.parentElement, () => img.classList.add('in2'), 0.12); });
onSee($('.lg'), el => el.classList.add('in2'), 0.45);

// Titulares: las palabras suben una por una
if (!calm) $$('h2').forEach(h => {
  h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><span style="transition-delay:${i * 70}ms">${w}</span></span>`).join(' ');
  onSee(h, () => h.classList.add('up'), 0.3);
});

// Chat: el cliente escribe, el mensaje se envía y el asistente responde
const log = $('#wlog'), field = $('#wtx'), send = $('#wsend'), state = $('#wst'), sum = $('.sum'), again = $('.again');
const TICK = '<svg class="tk" viewBox="0 0 18 11" aria-hidden="true"><path d="M1 6l3.4 3.6L11.5 1.5M7.6 8.7l1 .9L16 1.5"/></svg>';
const makeMsg = (text, mine, time) => { const m = document.createElement('div'); m.className = 'wm ' + (mine ? 'wo' : 'wi2'); m.innerHTML = `<p>${text}<span class="wt">${time}${mine ? TICK : ''}</span></p>`; return m; };
const dayTag = t => `<span class="wd">${t}</span>`;
const sumTitle = $('h3', sum), sumStart = sumTitle.textContent;
const fill = data => Object.entries(data || {}).forEach(([k, v]) => {
  const d = $(`[data-k="${k}"]`, sum); d.textContent = v; d.classList.add('ok');
  if (!calm) d.animate([{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: OUT });
});
const enter = (el, log = $('#wlog')) => {
  log.append(el);
  log.parentElement.scrollTop = 1e6;
  const shift = el.offsetHeight + 7;
  log.animate([{ transform: `translateY(${shift}px)` }, { transform: 'none' }], { duration: 220, easing: OUT });
  el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 });
};
const hold = async ms => { await wait(ms); while (paused) await wait(300); };
const playChat = async () => {
  again.disabled = true; again.classList.add('wait');
  log.innerHTML = dayTag(T.today); sumTitle.textContent = sumStart; sum.classList.remove('done');
  $$('dd', sum).forEach(d => { d.textContent = ''; d.classList.remove('ok'); });
  await hold(500);
  for (const [who, text, time, data] of T.booking) {
    if (who === 'c') {
      field.textContent = ''; field.classList.add('on'); send.classList.add('go');
      for (const ch of text) { field.textContent += ch; await wait(24); }
      await wait(220);
      send.animate([{ transform: 'none' }, { transform: 'scale(.9)' }, { transform: 'none' }], { duration: 180 });
      field.textContent = T.message; field.classList.remove('on'); send.classList.remove('go');
      const m = makeMsg(text, true, time);
      m.classList.add('sent'); enter(m); fill(data);
      await hold(450); m.classList.remove('sent');
    } else {
      await wait(250); state.textContent = T.typing;
      const dots = document.createElement('div');
      dots.className = 'wm wi2 ty'; dots.innerHTML = '<i></i><i></i><i></i>';
      enter(dots);
      await hold(Math.min(1500, 600 + text.length * 9));
      dots.remove(); state.textContent = T.online; enter(makeMsg(text, false, time));
      await hold(Math.min(1500, 500 + text.length * 9));
    }
  }
  sumTitle.textContent = T.bookingDone; sum.classList.add('done');
  sum.animate([{ transform: 'none' }, { transform: 'scale(1.04)' }, { transform: 'none' }], { duration: 450, easing: OUT });
  again.classList.remove('wait'); again.disabled = false;
};
if (calm) {
  again.hidden = true; log.innerHTML = dayTag(T.today);
  T.booking.forEach(([who, text, time, data]) => { log.append(makeMsg(text, who === 'c', time)); fill(data); });
  sumTitle.textContent = T.bookingDone; sum.classList.add('done'); log.parentElement.scrollTop = 1e6;
}
else {
  again.classList.add('wait');
  onSee($('.phone'), playChat, 0.35);
  again.addEventListener('click', playChat);
}

/* AGENDA: cada cliente escribe, el asistente ofrece horarios y la cita aparece en el calendario.
   Horario: [día 0-4, turno 0-2]. "from" indica que ya tenía una cita y la cambia. */
const { days: DAYS, hours: HOURS, booked: BOOKED, clients: CLIENTS } = T;
const cal = $('.cal'), blog = $('#blog'), bfield = $('#btx'), bsend = $('#bsend'), bstate = $('#bst'), bagain = $('#bagain');
const slot = ([d, t]) => $(`[data-s="${d}-${t}"]`, cal);
cal.innerHTML = DAYS.map((d, i) => `<b style="--o:${i * 4}">${d}</b>`).join('') + HOURS.map((h, t) => DAYS.map((d, i) => `<div class="slot" style="--o:${i * 4 + t + 1}" data-s="${i}-${t}"></div>`).join('')).join('') + '<p class="rec"></p>';
const rec = $('.rec');
const setSlot = (at, kind, name, job) => { const el = slot(at); el.className = 'slot ' + kind; el.innerHTML = `<small>${HOURS[at[1]]}</small>` + (name ? `<b>${name}</b>${job}` : `<span>${T.free}</span>`); return el; };
const resetCal = () => {
  DAYS.forEach((d, i) => HOURS.forEach((h, t) => setSlot([i, t], 'free')));
  BOOKED.forEach(([d, t, n, j]) => setSlot([d, t], 'busy', n, j));
  rec.textContent = T.week;
};
const book = c => {
  if (c.remind) {
    const el = slot(c.at);
    el.classList.add('conf'); $('em', el)?.remove(); el.insertAdjacentHTML('beforeend', `<em>${T.confirmed}</em>`);
    rec.textContent = T.reminded.replace('{name}', c.name);
    return el;
  }
  if (c.from) setSlot(c.from, 'free');
  rec.textContent = T.booked1.replace('{name}', c.name).replace('{day}', document.documentElement.lang === 'es' ? DAYS[c.at[0]].toLowerCase() : DAYS[c.at[0]]).replace('{hour}', HOURS[c.at[1]]);
  return setSlot(c.at, 'got', c.name, c.job);
};
const bubble = (text, mine, min) => makeMsg(text, mine, `2:${min} ${T.pm}`);
const openChat = c => {
  $('#bname').textContent = c.name; $('#bav').textContent = c.name.split(' ').map(w => w[0]).join('');
  blog.innerHTML = dayTag(c.day || T.today);
};
const minute = n => String(15 + n * 4);
const playAgenda = async () => {
  bagain.disabled = true; bagain.classList.add('wait');
  resetCal();
  for (const [n, c] of CLIENTS.entries()) {
    openChat(c);
    if (n) $('.wb', $('.p2')).animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 380, easing: OUT });
    let last;
    for (const [i, text] of c.chat.entries()) {
      if (i % 2 === (c.remind ? 0 : 1)) {
        await hold(350);
        bfield.textContent = ''; bfield.classList.add('on'); bsend.classList.add('go');
        for (let k = 3; k < text.length + 3; k += 3) { bfield.textContent = text.slice(0, k); await wait(30); }
        await wait(150);
        bfield.textContent = T.message; bfield.classList.remove('on'); bsend.classList.remove('go');
        enter(last = bubble(text, true, minute(n)), blog);
      } else {
        bstate.textContent = T.typing;
        await hold(900);
        bstate.textContent = T.online;
        enter(bubble(text, false, minute(n)), blog);
      }
      await hold(650);
    }
    if (c.remind) {
      book(c).animate([{ transform: 'none' }, { transform: 'scale(1.08)' }, { transform: 'none' }], { duration: 500, easing: OUT });
      await hold(1200);
      continue;
    }
    // La cita sale del chat y vuela a su espacio en el calendario
    const a = last.getBoundingClientRect(), el = book(c), b = el.getBoundingClientRect(), wide = innerWidth > 700;
    const start = wide ? `translate(${a.left - b.left}px, ${a.top - b.top}px)` : 'scale(.9)';
    el.animate([{ opacity: 0, transform: start }, { opacity: 1, transform: start, offset: 0.12 }, { opacity: 1, transform: 'none' }], { duration: wide ? 850 : 400, easing: INOUT });
    rec.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: wide ? 700 : 200, fill: 'backwards' });
    await hold(2000);
  }
  bagain.classList.remove('wait'); bagain.disabled = false;
};
resetCal();
if (calm) {
  const c = CLIENTS.at(-1);
  CLIENTS.forEach(book); openChat(c);
  c.chat.forEach((t, i) => blog.append(bubble(t, i % 2 === 0, minute(4))));
  bagain.hidden = true;
} else {
  openChat(CLIENTS[0]); bagain.classList.add('wait');
  onSee($('.bk'), playAgenda, 0.3);
  bagain.addEventListener('click', playAgenda);
}

// Tarjetas de valor: cada una cobra vida al llegar
if (!calm) {
  const show = (els, from, gap) => els.forEach((el, i) => el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration: 600, delay: i * gap, easing: OUT, fill: 'backwards' }));
  $$('.ibx em').forEach(e => { e.textContent = T.fresh; e.classList.add('new'); });
  onSee($('.ibx'), async el => {
    show([...el.children], 'translateX(120px)', 260);
    for (const e of $$('em', el)) {
      await wait(1000);
      e.textContent = T.answered; e.classList.remove('new');
      e.animate([{ transform: 'scale(.9)' }, { transform: 'none' }], { duration: 250, easing: OUT });
    }
  }, 0.5);
  onSee($('.mi'), el => {
    $('.arc', el).animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1300, delay: 200, easing: INOUT, fill: 'backwards' });
    show([$('.n1', el), $('.n2', el)], 'scale(.5)', 1100);
    el.classList.add('go');
  }, 0.35);
  onSee($('.vi'), el => {
    $('.sun', el).animate([{ transform: 'translateY(130px)' }, { transform: 'none' }], { duration: 1600, delay: 200, easing: OUT, fill: 'backwards' });
    show([$('.row', el)], 'translateY(60px)', 0);
  }, 0.35);
  onSee($('.fl'), el => {
    show($$('span, em', el), 'scale(.85)', 300);
    $$('i', el).forEach((x, i) => { const p = innerWidth > 700 ? 'scaleX' : 'scaleY'; x.animate([{ transform: p + '(0)' }, { transform: 'none' }], { duration: 400, delay: 300 + i * 350, easing: INOUT, fill: 'backwards' }); });
  }, 0.5);
  onSee($('.bw'), el => show([...$$('.bp > div > *', el), $('img', el)], 'translateY(24px)', 110), 0.5);
  onSee($('.po'), el => show([el, $('.nt')], 'translateY(50px)', 450), 0.4);
  onSee($('.s-gd .sv'), el => show([...el.children], 'translateY(40px)', 160), 0.4);
  onSee($('.tm'), el => show($$('span', el), 'translateX(120px)', 110), 0.4);
  onSee($('.cn'), el => {
    show($$(':scope > span', el), 'translateX(-60px)', 110);
    $$('path', el).slice(0, 3).forEach((p, i) => p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 800, delay: 450 + i * 120, easing: INOUT, fill: 'backwards' }));
    $('em', el).animate([{ opacity: 0, transform: 'scale(.8)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 1200, easing: OUT, fill: 'backwards' });
  }, 0.4);
}

const REELS = T.reels, BASE = document.documentElement.dataset.base || '';
const rail = $('.rail');
rail.innerHTML = REELS.map(r => `<article class="reel"><img src="${BASE + r.poster}" alt="" loading="lazy" draggable="false"><div class="rb"><svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg></div><p class="rc">${r.title}</p><button type="button" aria-label="${T.play} ${r.title}"></button></article>`).join('');
const reels = $$('.reel');
// Al reproducir, la tarjeta crece hasta el centro con la forma de su video (vertical u horizontal)
const zoom = document.body.appendChild(document.createElement('dialog')), EASE = 'cubic-bezier(.23,1,.32,1)';
zoom.className = 'zoom';
zoom.innerHTML = `<video controls playsinline></video><button type="button" aria-label="${T.close}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
const film = $('video', zoom);
let card = null, closing = false;
const fromCard = () => {
  const a = card.getBoundingClientRect(), z = zoom.getBoundingClientRect();
  return { transform: `translate(${a.left + a.width / 2 - z.left - z.width / 2}px,${a.top + a.height / 2 - z.top - z.height / 2}px) scale(${Math.min(a.width / z.width, a.height / z.height)})` };
};
const enlarge = r => {
  const data = REELS[reels.indexOf(r)];
  card = r; closing = false;
  zoom.classList.toggle('wide', !!data.wide);
  zoom.setAttribute('aria-label', data.title);
  film.src = BASE + data.video;
  zoom.showModal();
  zoom.animate(calm ? [{ opacity: 0 }, { opacity: 1 }] : [{ ...fromCard(), opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: calm ? 150 : 420, easing: EASE });
  r.style.visibility = 'hidden';
  film.play().catch(() => {});
};
const shrink = () => {
  if (closing || !zoom.open) return;
  closing = true; film.pause();
  zoom.classList.add('out');
  zoom.animate(calm ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: 'none', opacity: 1 }, { ...fromCard(), opacity: 0.4 }], { duration: calm ? 120 : 260, easing: EASE, fill: 'forwards' })
    .finished.then(a => { zoom.close(); a.cancel(); });
};
zoom.addEventListener('cancel', e => { e.preventDefault(); shrink(); });
zoom.addEventListener('click', e => { if (e.target === zoom) shrink(); });
$('button', zoom).addEventListener('click', shrink);
zoom.addEventListener('close', () => { zoom.classList.remove('out'); film.removeAttribute('src'); film.load(); if (card) { card.style.visibility = ''; $('button', card).focus({ preventScroll: true }); } });
reels.forEach((r, i) => $('button', r).addEventListener('click', () => { enlarge(r); goTo(i); }));
// Carrusel: la posición la decide solo "cur"; no usa scroll nativo, así nada compite por moverlo
let cur = Math.floor((reels.length - 1) / 2), dragged = false;
const layout = (shift = 0) => {
  const step = reels[0].offsetWidth + 18;
  reels.forEach((r, i) => {
    const d = i - cur + shift / step, k = Math.max(-1.6, Math.min(1.6, d));
    r.style.transform = `translateX(${(d * step).toFixed(1)}px)` + (calm ? '' : ` perspective(1000px) rotateY(${(k * -14).toFixed(2)}deg) scale(${(1 - Math.min(1, Math.abs(k)) * 0.12).toFixed(3)})`);
  });
};
const goTo = i => {
  const next = Math.max(0, Math.min(reels.length - 1, i));
  cur = next; layout();
  $('#rp').setAttribute('aria-disabled', cur === 0); $('#rx').setAttribute('aria-disabled', cur === reels.length - 1);
};
$('#rp').addEventListener('click', () => goTo(cur - 1));
$('#rx').addEventListener('click', () => goTo(cur + 1));
rail.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); goTo(cur + k); } });
reels.forEach((r, i) => r.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) goTo(i); }));
// Arrastrar con el dedo o el mouse
let x0 = null;
rail.addEventListener('pointerdown', e => { if (e.button) return; x0 = e.clientX; dragged = false; });
addEventListener('pointermove', e => {
  if (x0 === null) return;
  const dx = e.clientX - x0;
  if (!dragged && Math.abs(dx) < 8) return;
  dragged = true; rail.classList.add('drag'); layout(dx);
});
const drop = e => {
  if (x0 === null) return;
  const dx = e.clientX - x0; x0 = null; rail.classList.remove('drag');
  if (dragged) goTo(e.type === 'pointerup' && Math.abs(dx) > 50 ? cur - Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / (reels[0].offsetWidth + 18))) : cur);
};
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
rail.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
// Trackpad: un gesto lateral claro avanza un reel; el movimiento vertical no lo toca
let swipe = 0, quiet = 0, lock = false;
rail.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.5) return;
  e.preventDefault();
  clearTimeout(quiet); quiet = setTimeout(() => { swipe = 0; lock = false; }, 160);
  if (lock) return;
  swipe += e.deltaX;
  if (Math.abs(swipe) > 60) { lock = true; goTo(cur + Math.sign(swipe)); }
}, { passive: false });
addEventListener('resize', () => layout());
goTo(cur);

// Movimiento ligado al scroll
if (!calm) {
  const strip = $('.strip div'), nbg = $('.nbg'), night = $('.night'), man = $('.man'), grow = $$('[data-grow]'), stack = $$('.vc'), ink = $('.ab .big'), lim = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
  ink.classList.add('ink');
  ink.innerHTML = ink.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const words = $$('span', ink);
  let busy = false;
  const draw = () => {
    busy = false;
    const vh = innerHeight, box = el => el.getBoundingClientRect();
    const sp = lim(1 - box(strip.parentElement).top / vh, 0, 1.2), room = strip.scrollWidth - innerWidth;
    const n = box(night), g = grow.map(box), c = stack.map(box), k = box(ink);
    strip.style.transform = `translateX(${(-sp / 1.2 * Math.min(room, 1400)).toFixed(1)}px)`;
    man.style.translate = `0 ${(lim(scrollY / vh) * 50).toFixed(1)}px`;
    nbg.style.transform = `translateY(${(lim((n.top + n.height / 2 - vh / 2) / vh, -1, 1) * -7).toFixed(2)}%)`;
    grow.forEach((el, i) => { const p = lim((g[i].top / vh - 0.25) / 0.75); el.style.clipPath = p ? `inset(0 ${(p * 7).toFixed(2)}% round ${(p * 44).toFixed(0)}px)` : 'none'; });
    stack.forEach((el, i) => { if (i < stack.length - 1) { const p = lim(1 - (c[i + 1].top - c[i].top) / c[i].height); el.style.transform = `scale(${(1 - p * 0.07).toFixed(4)})`; } });
    const p = lim((vh * 0.9 - k.top) / (vh * 0.45));
    words.forEach((w, i) => { w.style.opacity = lim(p * words.length - i, 0.2, 1); });
  };
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
}
