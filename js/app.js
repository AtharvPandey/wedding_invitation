/* Wedding invitation — app logic. You normally don't need to edit this file. */
(function(){
const C = window.WEDDING;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const G = C.groom, B = C.bride, w = C.wedding, W = new Date(w.dateTime);
const fmt = (d, o) => d.toLocaleDateString('en-IN', o);
const roman = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const full = d => fmt(d, {weekday:'long', day:'numeric', month:'long', year:'numeric'});

/* ---------- text ---------- */
$$('[data-fill]').forEach(el => el.textContent = C[el.dataset.fill] || '');
$$('[data-g]').forEach(el => el.textContent = G.name);
$$('[data-b]').forEach(el => el.textContent = B.name);
$$('[data-gi]').forEach(el => el.textContent = G.name[0]);
$$('[data-bi]').forEach(el => el.textContent = B.name[0]);
$$('.nm-split').forEach(el => { el.innerHTML = [...el.textContent].map((ch, i) => `<span class="ch" style="--i:${i}">${esc(ch)}</span>`).join(''); });
const guest = new URLSearchParams(location.search).get('to');
if (guest) $('#guestName').textContent = 'Dear ' + guest.slice(0, 50);

const dots = fmt(W, {day:'2-digit'}) + ' · ' + fmt(W, {month:'2-digit'}) + ' · ' + W.getFullYear();
$('#heroDate').textContent = dots; $('#footDate').textContent = dots;
$('#host').textContent = w.host; $('#hostLine').textContent = w.hostLine;
$('#gParents').textContent = G.fullName + ' · ' + G.parents;
$('#bParents').textContent = B.fullName + ' · ' + B.parents;
$('#invDate').innerHTML = esc(full(W).toUpperCase()) + '<br>SHUBH LAGAN AT ' + esc(w.lagan.toUpperCase());
$('#nG').textContent = G.fullName; $('#nB').textContent = B.fullName + ' · ' + B.parents;

/* ---------- opening sequence: Ganesh ji → Shri Ganeshaya Namah → blessings word by word → names ---------- */
const NAV_AT = 1.5;                                     // seconds after "Open Invitation" the navbar slides in
(function(){
  const seqs = $$('.hero .seq');
  const set = (el, d) => el && el.style.setProperty('--d', d.toFixed(2) + 's');
  let t = 0.9;
  set(seqs[0], t); set($('.halo'), t + 1.2);
  t += 1.3; set(seqs[1], t);
  t += 0.8;
  $('#heroBless').innerHTML = (C.heroBlessing || []).map(line => '<span class="ln">' +
    line.split(' ').map(word => { const h = `<span class="w" style="--d:${t.toFixed(2)}s">${esc(word)}</span> `; t += 0.09; return h; }).join('') +
    '</span>').join('');
  t += 0.5;
  for (let i = 2; i < seqs.length; i++){ set(seqs[i], t); t += (i >= 4 && i <= 6) ? 0.45 : 0.3; }
  window.__seqEnd = t + 0.8;                         // seconds until the whole opening animation has finished
})();

/* ---------- Shubh Mangal block ---------- */
const MG = C.mangal || {};
$('#shloka').innerHTML = (MG.shloka || []).map(l => `<span>${esc(l)}</span>`).join('');
$('#mMsg').innerHTML = (MG.message || []).map(p => `<p>${esc(p)}</p>`).join('');
$('#stats').innerHTML = (MG.stats || []).map(s => `<div class="stat fade"><b data-n="${+s.n}">0</b><small>${esc(s.label)}</small></div>`).join('');
$('#vows').textContent = MG.vows || '';
const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; countIO.unobserve(e.target);
  const el = e.target, end = +el.dataset.n, t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), {threshold: .6});
$$('.stat b').forEach(b => countIO.observe(b));

/* ---------- celebrations ---------- */
let n = 0;
$('#days').innerHTML = C.days.map(d => {
  const dd = new Date(d.date + 'T00:00:00');
  return `<div class="day">
    <div class="day-head fade"><div class="tick"></div>
      <p class="eyebrow">${esc(d.label.toUpperCase())} · ${esc(fmt(dd, {weekday:'long'}).toUpperCase())}</p>
      <div class="day-num">${String(dd.getDate()).padStart(2, '0')}</div>
      <p class="eyebrow light">${esc(fmt(dd, {month:'long', year:'numeric'}).toUpperCase())}</p>
      <p class="day-title">${esc(d.title)} — ${esc(d.subtitle)}</p></div>
    <div class="grid">${d.events.map(e => { n++;
      const dark = e.tone === 'navy' || e.tone === 'wine';
      const bg = e.tone === 'navy' ? '#1d2440' : e.tone === 'wine' ? '#4a1222' : `var(--t-${e.tone || 'ivory'})`;
      return `<article class="card ${dark ? 'dark' : ''}" style="--tone:${bg}">
        <div class="top"><p class="eyebrow">CELEBRATION ${roman[n-1] || n}</p><img class="ic" src="${esc(e.image)}" alt="" loading="lazy"></div>
        <h3>${esc(e.name)}</h3>
        <p class="line">${esc(e.line)}</p>
        <dl><div><dt>DATE</dt><dd>${esc(fmt(dd, {day:'numeric', month:'long'}))}</dd></div>
            <div><dt>TIME</dt><dd>${esc(e.time)}</dd></div>
            <div><dt>VENUE</dt><dd>${esc(e.venue)}</dd></div></dl>
        ${e.map ? `<a class="dir" href="${esc(e.map)}" target="_blank" rel="noopener">GET DIRECTIONS →</a>` : ''}
      </article>`; }).join('')}</div></div>`;
}).join('');

/* ---------- venue ---------- */
$('#vName').textContent = w.venue; $('#vAddr').textContent = w.address;
$('#vList').innerHTML = C.days.flatMap(d => d.events).filter(e => e.venue === w.venue).map(e => `<li>${esc(e.name)}</li>`).join('');
$('#vDir').href = C.mapLink;
const utc = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
$('#vCal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(`${G.name} weds ${B.name}`)
  + '&dates=' + utc(W) + '/' + utc(new Date(W.getTime() + 5 * 3600e3)) + '&location=' + encodeURIComponent(w.venue + ', ' + w.address);
$('#map').src = 'https://maps.google.com/maps?q=' + encodeURIComponent(C.mapEmbedQuery || w.venue) + '&z=15&output=embed';
$('#contacts').innerHTML = C.contacts.map(p => `<a href="tel:${esc(p.phone.replace(/\s/g, ''))}"><span>${esc(p.name)}</span><span>${esc(p.phone)}</span></a>`).join('');
$('#cdNote').textContent = `${full(W)} · ${w.venue}`;

/* ---------- countdown ---------- */
function tick(){
  const ms = W - Date.now(); if (ms <= 0){ $('#cdRow').innerHTML = '<p>The celebrations have begun!</p>'; return; }
  const s = Math.floor(ms / 1000), p = v => String(v).padStart(2, '0');
  $('#cdD').textContent = p(Math.floor(s / 86400)); $('#cdH').textContent = p(Math.floor(s % 86400 / 3600));
  $('#cdM').textContent = p(Math.floor(s % 3600 / 60)); $('#cdS').textContent = p(s % 60);
}
tick(); setInterval(tick, 1000);

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
$$('.fade, .card').forEach(el => io.observe(el));

/* ---------- nav (fixed) + mobile menu + names one by one + scroll hint ---------- */
const nav = $('#nav'), menuBtn = $('#menuBtn');
const navLinks = $$('.links a'), secs = navLinks.map(a => $(a.getAttribute('href')));
menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
navLinks.forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }));
document.addEventListener('click', e => { if (!nav.contains(e.target)) nav.classList.remove('open'); });

const layers = $$('#names .layer'), names = $('#names'), hint = $('#scrollHint');
const nmDots = $$('.nm-dots i'), nmArch = $('.nm-arch');
let busy = false;
function onScroll(){
  const vh = innerHeight;
  nav.classList.toggle('scrolled', scrollY > 10);
  const r = names.getBoundingClientRect();
  const prog = Math.min(.999, Math.max(0, -r.top / (r.height - vh)));
  const cut = [0.30, 0.63];                            // where screen 2 and screen 3 start (screen 3 holds longer)
  const step = prog < cut[0] ? 0 : prog < cut[1] ? 1 : 2;
  layers.forEach((l, i) => { l.classList.toggle('active', i === step); l.classList.toggle('past', i < step); });
  nmDots.forEach((d, i) => d.classList.toggle('on', i === step));
  if (nmArch) nmArch.style.setProperty('--as', (0.94 + prog * 0.08).toFixed(3));
  // scroll hint: once the guest reaches the end, hide it for the rest of the visit
  if (!document.body.classList.contains('locked') && scrollY + vh > document.documentElement.scrollHeight - 160) hint.classList.add('off');
  let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < vh * .35) cur = i; });
  navLinks.forEach((a, i) => a.classList.toggle('on', i === cur));
  busy = false;
}
addEventListener('scroll', () => { if (!busy){ busy = true; requestAnimationFrame(onScroll); } }, {passive:true});

/* ---------- soft petals ---------- */
const cv = $('#petals'), ctx = cv.getContext('2d'); let P = [];
const np = a => ({x: Math.random() * innerWidth, y: a ? Math.random() * innerHeight : -20, s: 6 + Math.random() * 6, vy: .4 + Math.random() * .7,
  vx: -.2 + Math.random() * .4, a: Math.random() * 6.28, va: -.02 + Math.random() * .04, w: Math.random() * 6.28, c: ['#e8b4b8','#d99aa5','#e9c98f'][Math.floor(Math.random() * 3)]});
function size(){ const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; ctx.setTransform(d, 0, 0, d, 0, 0); P = Array.from({length: innerWidth < 700 ? 12 : 20}, () => np(true)); }
function draw(){
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of P){ p.y += p.vy; p.w += .02; p.x += p.vx + Math.sin(p.w) * .4; p.a += p.va; if (p.y > innerHeight + 20) Object.assign(p, np(false));
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, Math.abs(Math.cos(p.w)) * .7 + .3); ctx.globalAlpha = .6; ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.moveTo(0, -p.s/2); ctx.bezierCurveTo(p.s/2, -p.s/2, p.s/2, p.s/3, 0, p.s/2); ctx.bezierCurveTo(-p.s/2, p.s/3, -p.s/2, -p.s/2, 0, -p.s/2); ctx.fill(); ctx.restore(); }
  requestAnimationFrame(draw);
}
size(); addEventListener('resize', size);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();

/* ---------- music ----------
   v10.1 fix: music PAUSES when the guest leaves (switches app/tab or locks the phone)
   and RESUMES from the same second when they come back. If the guest switched it
   off with the ♪ button, it stays off. Position is also remembered for 30 minutes
   if the page is closed and reopened.                                              */
const audio = $('#song'), mb = $('#music'); let synth = null, useSynth = false, playing = false;
let userMuted = false, pausedByLeave = false;
const POS_KEY = 'wedSongPos';
audio.src = C.music || ''; audio.addEventListener('error', () => useSynth = true);
audio.addEventListener('loadedmetadata', () => {
  try { const s = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
    if (s && Date.now() - s.at < 30 * 60 * 1000 && s.t > 0 && s.t < audio.duration) audio.currentTime = s.t; } catch(e){}
}, {once:true});
const savePos = () => { try { if (!useSynth && audio.currentTime > 0) localStorage.setItem(POS_KEY, JSON.stringify({t: audio.currentTime, at: Date.now()})); } catch(e){} };
function startSynth(){
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const ac = new AC(), out = ac.createGain(); out.gain.value = .15; out.connect(ac.destination);
  const notes = [261.6, 293.7, 329.6, 370, 392, 440, 493.9, 523.3], tune = [4,5,6,7,6,5,4,2,3,4,2,1,0,1,2,4,5,4,2,1,0,-1,0,0];
  [130.8, 196].forEach(f => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.value = .1; o.connect(g).connect(out); o.start(); });
  let i = 0; setInterval(() => { if (ac.state !== 'running') return; const k = tune[i++ % tune.length]; if (k < 0) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'triangle'; o.frequency.value = notes[k];
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.45, t + .05); g.gain.exponentialRampToValueAtTime(.001, t + 1.4); o.connect(g).connect(out); o.start(t); o.stop(t + 1.5); }, 520);
  synth = {ac};
}
function setOn(){ playing = true; mb.classList.add('playing'); mb.classList.remove('muted'); }
function setOff(){ playing = false; mb.classList.remove('playing'); mb.classList.add('muted'); }
function play(){
  if (useSynth){ if (!synth) startSynth(); else synth.ac.resume(); setOn(); return; }
  audio.play().then(setOn).catch(err => {
    if (err && err.name === 'NotAllowedError'){            // phone blocked auto-resume → resume on next tap
      setOff(); document.addEventListener('pointerdown', () => { if (!userMuted) play(); }, {once:true});
    } else { useSynth = true; play(); }                     // file missing/broken → built-in tune
  });
}
function pause(){ if (synth) synth.ac.suspend(); audio.pause(); savePos(); setOff(); }
mb.addEventListener('click', () => { if (playing){ userMuted = true; pause(); } else { userMuted = false; play(); } });
document.addEventListener('visibilitychange', () => {
  if (document.hidden){ if (playing){ pausedByLeave = true; pause(); } }
  else if (pausedByLeave && !userMuted){ pausedByLeave = false; play(); }   // continues from the same second
});
addEventListener('pagehide', () => { savePos(); audio.pause(); if (synth) synth.ac.suspend(); });
setInterval(() => { if (playing) savePos(); }, 3000);
/* ---------- open invitation ---------- */
$('#openBtn').addEventListener('click', () => {
  scrollTo(0, 0);
  $('#opening').classList.add('open');
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('go')));
  setTimeout(() => document.body.classList.add('nav-on'), NAV_AT * 1000);
  // page stays locked while the opening animation plays; scrolling unlocks only when it is complete
  setTimeout(() => { document.body.classList.remove('locked'); document.body.classList.add('hint-on'); onScroll(); }, window.__seqEnd * 1000);
  mb.classList.add('show'); play();
  setTimeout(() => $('#opening').classList.add('gone'), 1700);
  onScroll();
});

/* ---------- block scrolling while the opening animation is playing ---------- */
const stop = e => { if (document.body.classList.contains('locked')) e.preventDefault(); };
addEventListener('wheel', stop, {passive:false});
addEventListener('touchmove', stop, {passive:false});
addEventListener('keydown', e => { if (['ArrowDown','ArrowUp','PageDown','PageUp','Space',' ','End','Home'].includes(e.key)) stop(e); });
$$('#nav a').forEach(a => a.addEventListener('click', e => stop(e)));

/* ---------- RSVP → WhatsApp ---------- */
$('#rsvpForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#rName').value.trim(); let k = parseInt($('#rGuests').value, 10);
  if (!name){ $('#rErr').textContent = 'Please enter your name.'; return; }
  if (!Number.isFinite(k) || k < 1) k = 1; if (k > 30) k = 30; $('#rGuests').value = k; $('#rErr').textContent = '';
  const msg = `🙏 RSVP — ${G.name} weds ${B.name}\nName: ${name}\nGuests: ${k}\nResponse: ${$('#rAttend').value}\nBlessings: ${$('#rMsg').value.trim() || '-'}`;
  window.open(`https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
});
onScroll();
})();
