{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Données ---------- */
const MOTIFS = [
  { slug: 'bilan-cardiaque', name: 'Bilan cardiaque',
    text: "Un point complet sur votre cœur et vos facteurs de risque : écoute de vos symptômes, examen clinique et, si nécessaire, examens complémentaires réalisés au cabinet.",
    img: 'assets/stethoscope-tensiometre.webp', alt: "Stéthoscope et tensiomètre manuel posés sur un drap blanc" },
  { slug: 'hypertension-arterielle', name: 'Hypertension',
    text: "Confirmer le diagnostic, rechercher un retentissement sur le cœur et ajuster le traitement dans la durée, avec des objectifs adaptés à votre âge.",
    img: 'assets/tensiometre-brassard.webp', alt: "Tensiomètre électronique au bras affichant une mesure" },
  { slug: 'electrocardiogramme', name: 'Électrocardiogramme',
    text: "Un examen rapide et indolore, réalisé au cabinet, pour analyser le rythme et l'activité électrique du cœur.",
    img: 'assets/moniteur-ecg.webp', alt: "Moniteur affichant plusieurs tracés d'électrocardiogramme" },
  { slug: 'echographie-cardiaque', name: 'Échographie cardiaque',
    text: "Voir le cœur en mouvement pour évaluer le muscle cardiaque et les valves. L'examen est sans rayons et sans douleur.",
    img: 'assets/coeur-3d-sm.webp', alt: "Cœur anatomique en verre bleuté", heart: true },
  { slug: 'cholesterol', name: 'Suivi du cholestérol',
    text: "Évaluer votre risque cardiovasculaire global et adapter la prise en charge du cholestérol, en tenant compte de vos autres traitements.",
    img: 'assets/consultation-echange.webp', alt: "Échange entre une médecin et un patient âgé en consultation" },
  { slug: 'test-effort', name: "Test d'effort",
    text: "Observer le cœur pendant un effort progressif et surveillé, pour rechercher des signes qui n'apparaissent pas au repos.",
    img: 'assets/traces-ecg.webp', alt: "Tracés de surveillance cardiaque sur un écran", ink: true }
];

const EXAMS = [
  { name: 'Électrocardiogramme (ECG)', cap: 'Visuel d’illustration',
    p: ["Des électrodes posées sur la poitrine, les bras et les jambes enregistrent l'activité électrique du cœur pendant quelques minutes, au repos.",
        "<strong>À quoi sert-il&#8239;?</strong> Repérer un trouble du rythme, une anomalie de conduction ou des signes évocateurs d'une souffrance du cœur. L'examen est indolore."] },
  { name: 'Échographie transthoracique', cap: 'La salle d’examen du cabinet',
    p: ["Une sonde posée sur la poitrine, avec un gel, permet de voir le cœur battre en temps réel.",
        "<strong>À quoi sert-elle&#8239;?</strong> Mesurer la taille des cavités, apprécier la contraction du muscle et le fonctionnement des valves. Sans rayons, sans douleur."] },
  { name: 'Holter tensionnel', cap: 'Principe : des mesures régulières sur 24 heures', dark: true,
    p: ["Un brassard relié à un petit boîtier mesure automatiquement votre tension à intervalles réguliers, en général sur 24 heures, de jour comme de nuit.",
        "<strong>À quoi sert-il&#8239;?</strong> Confirmer une hypertension en conditions de vie réelles, ou vérifier l'efficacité d'un traitement."] },
  { name: 'Holter ECG', cap: 'Tracé d’illustration', dark: true,
    p: ["Un enregistreur léger, porté sur soi, enregistre le rythme cardiaque en continu, le plus souvent pendant 24 heures ou plus.",
        "<strong>À quoi sert-il&#8239;?</strong> Rechercher la cause de palpitations, de malaises ou d'un trouble du rythme qui ne se manifeste pas pendant la consultation."] }
];

const FAQ = [
  ["Qu'est-ce qu'un cardio-gériatre ?", "C'est un médecin qui prend en charge les maladies du cœur et des vaisseaux en tenant compte des particularités liées à l'âge : présence de plusieurs maladies, nombreux traitements, fragilité, autonomie. Le suivi est pensé pour la personne dans son ensemble."],
  ["Quelle est la différence entre la cardiologie et la cardio-gériatrie ?", "La cardiologie concerne le cœur à tout âge. La cardio-gériatrie s'intéresse plus particulièrement aux patients âgés, chez qui les symptômes peuvent être moins typiques et les traitements doivent être ajustés avec prudence, en fonction des autres pathologies et des médicaments déjà pris."],
  ["Quand réaliser un bilan cardiaque ?", "En cas d'essoufflement, de douleur dans la poitrine, de palpitations, de malaise ou de jambes gonflées, mais aussi en prévention lorsqu'il existe des facteurs de risque : hypertension, diabète, cholestérol, tabac, antécédents familiaux. Votre médecin traitant peut vous orienter. Une douleur thoracique brutale ou intense est une urgence : appelez le 141."],
  ["Comment se déroule un électrocardiogramme ?", "Vous êtes allongé, torse dégagé. Des électrodes autocollantes sont posées sur la poitrine, les poignets et les chevilles. L'enregistrement dure quelques minutes, il est indolore et ne nécessite aucune préparation particulière."],
  ["À quoi sert un Holter tensionnel ?", "Il mesure votre tension automatiquement pendant 24 heures, dans votre vie de tous les jours et pendant le sommeil. Il évite les mesures faussées par le stress du cabinet et permet d'évaluer l'efficacité d'un traitement contre l'hypertension."],
  ["Comment prendre rendez-vous au cabinet ?", "Par téléphone, au 06 87 92 16 58. Le cabinet est ouvert 7j/7 jusqu'à 19h ; au-delà, un service d'urgence est assuré avec déplacement à domicile. Pour une consultation sur place, appelez avant de vous déplacer pour confirmer le créneau. Vous pouvez aussi laisser vos coordonnées dans le formulaire de rappel. Pensez à apporter vos derniers comptes rendus, vos analyses récentes et la liste complète de vos médicaments."],
  ["Où se situe le cabinet à Mohammedia ?", "Le cabinet se trouve à Hassania 2, Bloc A, N° 90, au 1er étage, à Mohammedia. Le bouton Itinéraire de la section Le cabinet ouvre le trajet dans Google Maps."]
];

/* ---------- Motifs ---------- */
const list = $('#motifs-list'), frame = $('#motifs-frame');
const figCls = m => m.heart ? 'fig--heart' : (m.ink ? 'fig--ink' : '');
list.innerHTML = MOTIFS.map((m, i) => `
  <li class="motif${i === 0 ? ' is-on' : ''}">
    <button class="motif__btn" aria-expanded="${i === 0}" aria-controls="motif-${i}" data-i="${i}">
      <span class="motif__name">${m.name}</span>
      <span class="motif__arrow" aria-hidden="true"><i class="ph ph-arrow-right"></i></span>
    </button>
    <div class="motif__body" id="motif-${i}"><div class="motif__inner">
      <div class="motif__img ${figCls(m)}"><img src="${m.img}" alt="${m.alt}" loading="lazy"></div>
      <p>${m.text}</p>
    </div></div>
  </li>`).join('');
frame.innerHTML = MOTIFS.map((m, i) => `<figure class="${figCls(m)}${i === 0 ? ' is-on' : ''}"><img src="${m.img}" alt="" loading="lazy"></figure>`).join('');

// Bureau (> 900 px) : un seul motif ouvert, l'image suit à droite.
// Mobile : chaque motif s'ouvre et se referme seul, sans refermer les autres,
// pour que rien ne bouge au-dessus de l'élément touché.
const desk = matchMedia('(min-width: 901px)');
const setOpen = (el, on) => { el.classList.toggle('is-on', on); el.querySelector('button').setAttribute('aria-expanded', on); };
const setMotif = i => {
  $$('.motif', list).forEach((el, k) => setOpen(el, k === i));
  $$('figure', frame).forEach((f, k) => f.classList.toggle('is-on', k === i));
};
list.addEventListener('click', e => {
  const b = e.target.closest('.motif__btn'); if (!b) return;
  const i = +b.dataset.i;
  if (desk.matches) setMotif(i);
  else { const el = b.closest('.motif'); setOpen(el, !el.classList.contains('is-on')); }
});
if (matchMedia('(hover: hover) and (min-width: 901px)').matches) {
  list.addEventListener('mouseover', e => { const b = e.target.closest('.motif__btn'); if (b) setMotif(+b.dataset.i); });
}
// liens internes des pages futures : désactivés dans l'aperçu

/* ---------- Examens ---------- */
const exList = $('#exams-list'), stage = $('#exams-stage'), cap = $('#stage-cap');
const stageHTML = k => stage.querySelector(`.stage[data-k="${k}"]`).outerHTML.replace('is-on', '').replace('id="holter"', 'class="holter-m"');
exList.innerHTML = EXAMS.map((x, i) => `
  <div class="exam${i === 0 ? ' is-on' : ''}">
    <button class="exam__btn" aria-expanded="${i === 0}" aria-controls="exam-${i}" data-i="${i}">
      <span class="exam__n">0${i + 1}</span><span class="exam__name">${x.name}</span><span class="exam__plus" aria-hidden="true"></span>
    </button>
    <div class="exam__body" id="exam-${i}"><div class="exam__inner">
      <div class="exam__vis" aria-hidden="true">${stageHTML(i)}</div>
      ${x.p.map(t => `<p>${t}</p>`).join('')}
    </div></div>
  </div>`).join('');
const setExam = i => {
  $$('.exam', exList).forEach((el, k) => setOpen(el, k === i));
  $$('.stage', stage).forEach(s => s.classList.toggle('is-on', +s.dataset.k === i));
  cap.textContent = EXAMS[i].cap; cap.classList.toggle('is-dark', !!EXAMS[i].dark);
};
exList.addEventListener('click', e => {
  const b = e.target.closest('.exam__btn'); if (!b) return;
  const i = +b.dataset.i;
  if (desk.matches) setExam(i);
  else { const el = b.closest('.exam'); setOpen(el, !el.classList.contains('is-on')); }
});
// Retour au format bureau : on ne garde qu'un élément ouvert
desk.addEventListener('change', () => {
  if (!desk.matches) return;
  const firstOn = (sel, root) => Math.max(0, $$(sel, root).findIndex(el => el.classList.contains('is-on')));
  setMotif(firstOn('.motif', list)); setExam(firstOn('.exam', exList));
});
cap.textContent = EXAMS[0].cap;

/* ---------- Tracé Holter ECG (illustratif) ---------- */
const beat = t => { // t en [0,1) sur un cycle
  const g = (c, w, a) => a * Math.exp(-((t - c) ** 2) / (2 * w * w));
  return g(.16, .025, .12) - g(.30, .008, .10) + g(.32, .009, 1) - g(.345, .01, .22) + g(.56, .05, .26);
};
const drawers = [];
const mkTrace = cv => {
  const ctx = cv.getContext('2d'); let W = 0, H = 0, dpr = 1, off = 0;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const draw = () => {
    if (!W) size();
    ctx.clearRect(0, 0, W, H);
    const sq = Math.max(8, Math.round(W / 60));
    for (let x = 0, n = 0; x < W; x += sq, n++) { ctx.fillStyle = n % 5 ? 'rgba(196,43,59,.10)' : 'rgba(196,43,59,.22)'; ctx.fillRect(x, 0, 1, H); }
    for (let y = 0, n = 0; y < H; y += sq, n++) { ctx.fillStyle = n % 5 ? 'rgba(196,43,59,.10)' : 'rgba(196,43,59,.22)'; ctx.fillRect(0, y, W, 1); }
    const rows = W < 420 ? 2 : 3, period = sq * 18;
    ctx.strokeStyle = '#151D38'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
    for (let r = 0; r < rows; r++) {
      const base = H * (r + .6) / (rows + .2), amp = sq * 5.2, shift = r * period * .37;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 1.5) {
        const p = (((x + off + shift) % period) + period) % period / period;
        const y = base - beat(p) * amp; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  };
  new ResizeObserver(() => { size(); draw(); }).observe(cv);
  drawers.push({ step: dt => { off += dt * 0.09; draw(); }, cv });
  draw();
};
$$('#holter, .holter-m').forEach(mkTrace);

/* ---------- Cadran 24 h du Holter tensionnel (principe illustratif) ---------- */
const mkDial = cv => {
  const ctx = cv.getContext('2d'); let W = 0, H = 0, a = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  const ang = h => (h / 24) * Math.PI * 2 - Math.PI / 2;
  const draw = () => {
    if (!W) size();
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * .42, R = Math.min(W, H) * .29;
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(21,29,56,.12)';
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = R * .16; ctx.strokeStyle = '#DDE1F2';
    ctx.beginPath(); ctx.arc(cx, cy, R, ang(22), ang(31)); ctx.stroke();
    ctx.strokeStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy, R, ang(7), ang(22)); ctx.stroke();
    ctx.fillStyle = '#5B6475'; ctx.font = `500 ${Math.max(12, R * .085)}px "Plus Jakarta Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    [0, 6, 12, 18].forEach(hh => { const t = ang(hh); ctx.fillText(hh + ' h', cx + Math.cos(t) * R * 1.36, cy + Math.sin(t) * R * 1.36); });
    const pts = [];
    for (let m = 7 * 60; m < 22 * 60; m += 20) pts.push([m / 60, 1]);
    for (let m = 22 * 60; m < 31 * 60; m += 30) pts.push([(m / 60) % 24, 0]);
    const cur = ((a + Math.PI / 2) / (Math.PI * 2)) * 24 % 24;
    pts.forEach(([hh, day]) => {
      const t = ang(hh), done = ((hh - 7 + 24) % 24) <= ((cur - 7 + 24) % 24);
      ctx.beginPath(); ctx.arc(cx + Math.cos(t) * R, cy + Math.sin(t) * R, day ? R * .03 : R * .024, 0, Math.PI * 2);
      ctx.fillStyle = done ? '#465AC7' : 'rgba(70,90,199,.28)'; ctx.fill();
    });
    const t = ang(cur); ctx.strokeStyle = '#151D38'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(t) * R * .74, cy + Math.sin(t) * R * .74); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fillStyle = '#151D38'; ctx.fill();
    ctx.font = `600 ${R * .2}px "Plus Jakarta Sans", sans-serif`; ctx.fillText('24 h', cx, cy + R * .38);
    ctx.fillStyle = '#5B6475'; ctx.font = `500 ${Math.max(12, R * .075)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('Le jour : mesures rapprochées', cx, cy + R * 1.68);
    ctx.fillText('La nuit : mesures plus espacées', cx, cy + R * 1.68 + Math.max(18, R * .13));
  };
  new ResizeObserver(() => { size(); draw(); }).observe(cv);
  a = ang(13);
  drawers.push({ step: dt => { a += dt * 0.00035; draw(); }, cv });
  if (document.fonts) document.fonts.ready.then(draw);
  draw();
};
$$('.dial').forEach(mkDial);

let last = 0;
const loop = t => {
  const dt = Math.min(48, t - (last || t)); last = t;
  drawers.forEach(d => {
    if (!isVis(d.cv)) return;
    const ex = d.cv.closest('.exam'), st = d.cv.closest('.stage');
    if (ex ? ex.classList.contains('is-on') : st.classList.contains('is-on')) d.step(dt);
  });
  requestAnimationFrame(loop);
};
const visible = new WeakSet();
const isVis = el => visible.has(el);
const vio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
drawers.forEach(d => vio.observe(d.cv));
if (!reduce) requestAnimationFrame(loop);

/* ---------- FAQ ---------- */
$('#faq-list').innerHTML = FAQ.map(([q, a]) => `
  <details class="qa"><summary>${q.replace(' ?', '&#8239;?')}</summary><div class="qa__a"><div><p>${a}</p></div></div></details>`).join('');
// Données structurées FAQPage
const ld = document.createElement('script'); ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
document.head.appendChild(ld);

/* ---------- Carte Google Maps (site en ligne uniquement) ---------- */
const inPreview = /claude|anthropic|usercontent/.test(location.hostname) || location.protocol === 'file:';
if (!inPreview) {
  const f = document.createElement('iframe');
  f.title = 'Plan d’accès au cabinet du Dr Rharbaoui à Mohammedia'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
  f.src = 'https://www.google.com/maps?q=' + encodeURIComponent('Cabinet de Cardiologie Dr. Jaouhar Rharbaoui, Mohammedia') + '&output=embed';
  $('#map').appendChild(f);
}

/* ---------- Nav ---------- */
const nav = $('#nav'), burger = $('.nav__burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', open); menu.hidden = !open; document.body.style.overflow = open ? 'hidden' : ''; document.body.classList.toggle('menu-open', open);
});
menu.addEventListener('click', e => { if (e.target.closest('a')) { burger.setAttribute('aria-expanded', false); menu.hidden = true; document.body.style.overflow = ''; document.body.classList.remove('menu-open'); } });
new IntersectionObserver(([e]) => {
  nav.classList.toggle('is-scrolled', !e.isIntersecting || e.boundingClientRect.top < -40);
  $('.callbar').classList.toggle('is-on', !e.isIntersecting);
}, { rootMargin: '-120px 0px 0px 0px' }).observe($('.hero__ctas'));
// lien actif
const links = $$('.nav__links a');
const secIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
['accueil', 'docteur', 'consultations', 'examens', 'cabinet', 'contact'].forEach(id => { const s = document.getElementById(id); if (s) secIO.observe(s); });

/* ---------- Rail horizontal (cardio-gériatrie) ---------- */
$$('.rail').forEach(rail => {
  const sec = rail.closest('section');
  const [prev, next] = $$('.rbtn', sec);
  const bar = $('.rprog', sec);
  let raf = 0;
  const sync = () => {
    raf = 0;
    const max = rail.scrollWidth - rail.clientWidth;
    const x = rail.scrollLeft;
    if (prev) prev.disabled = x <= 2;
    if (next) next.disabled = x >= max - 2;
    if (bar) bar.style.setProperty('--rp', max > 0 ? Math.max(rail.clientWidth / rail.scrollWidth, (x + rail.clientWidth) / rail.scrollWidth) : 1);
  };
  const step = dir => {
    const tile = $('.tile', rail);
    const w = tile ? tile.getBoundingClientRect().width + 16 : rail.clientWidth * .8;
    rail.scrollBy({ left: dir * w * Math.max(1, Math.floor(rail.clientWidth / w) - 1), behavior: reduce ? 'auto' : 'smooth' });
  };
  prev && prev.addEventListener('click', () => step(-1));
  next && next.addEventListener('click', () => step(1));
  rail.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
  rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
  new ResizeObserver(sync).observe(rail);
  sync();
});

/* ---------- Bandeau des pathologies (bas du hero) ---------- */
(() => {
  const rb = $('.hstrip'); if (!rb) return;
  const btn = $('.hstrip__pause', rb);
  const set = paused => { rb.classList.toggle('is-paused', paused); btn.setAttribute('aria-pressed', paused); btn.setAttribute('aria-label', paused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'); };
  btn.addEventListener('click', () => set(!rb.classList.contains('is-paused')));
  // mobile : un appui sur le bandeau le met en pause, un second le relance
  $('.hstrip__view', rb).addEventListener('click', () => { if (matchMedia('(hover: none)').matches) set(!rb.classList.contains('is-paused')); });
})();

/* ---------- Formulaire de rappel (Netlify Forms) ---------- */
(() => {
  const f = $('.rdv__form'); if (!f) return;
  const status = $('.rdv__status', f);
  const msgs = { nom: 'Indiquez votre nom.', telephone: 'Indiquez un numéro de téléphone valide.' };
  const check = el => {
    const err = $('#e-' + (el.name === 'telephone' ? 'tel' : el.name));
    let ok = el.value.trim().length > 1;
    if (el.name === 'telephone') ok = el.value.replace(/[^0-9]/g, '').length >= 9;
    el.setAttribute('aria-invalid', !ok); if (err) err.textContent = ok ? '' : msgs[el.name];
    return ok;
  };
  const req = $$('[required]', f);
  req.forEach(el => el.addEventListener('blur', () => { if (el.value) check(el); }));
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = req.filter(el => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    const b = $('button[type=submit]', f); b.disabled = true; status.className = 'rdv__status'; status.textContent = 'Envoi en cours…';
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() });
      if (!res.ok) throw new Error(res.status);
      f.reset(); status.classList.add('is-ok');
      status.innerHTML = '<i class="ph ph-check-circle" aria-hidden="true"></i>Merci, votre demande est envoyée. Le secrétariat vous rappelle rapidement.';
    } catch (err) {
      status.classList.add('is-err');
      status.innerHTML = /claude|anthropic|usercontent/.test(location.hostname)
        ? "Aperçu : l'envoi sera actif une fois le site publié sur Netlify."
        : "L'envoi n'a pas abouti. Appelez directement le cabinet au <a href=\"tel:+212687921658\">06 87 92 16 58</a>.";
    }
    b.disabled = false;
  });
})();

/* ---------- Frises : chaque étape s'allume quand elle atteint le milieu de l'écran ---------- */
$$('[data-tl]').forEach(tl => {
  const steps = $$('.tl__step', tl);
  // le trait entre deux étapes se dessine quand l'étape suivante s'allume
  const update = () => steps.forEach((s, k) => s.classList.toggle('is-done', !!steps[k + 1] && steps[k + 1].classList.contains('is-on')));
  if (reduce) { steps.forEach(s => s.classList.add('is-on')); update(); return; }
  const tio = new IntersectionObserver(es => es.forEach(e => {
    const s = e.target;
    if (e.isIntersecting) s.classList.add('is-on');
    else if (e.boundingClientRect.top > 0) s.classList.remove('is-on'); // repasse au-dessus : on replie
    update();
  }), { rootMargin: '0px 0px -38% 0px' });
  steps.forEach(s => tio.observe(s));
});

/* ---------- Apparitions ---------- */
const rvTargets = ['.hero__copy > *', '.hero__visual', '.facts', '.h2', '.motifs__grid', '.geri__fig', '.geri__copy > *:not(.h2)', '.geri__bar', '.rail', '.exams__grid', '.doc__photo', '.doc__copy > *:not(.h2)', '.cab__grid', '.gallery', '.faq__list', '.contact__in'];
$$(rvTargets.join(',')).forEach((el, i) => { el.classList.add('rv'); if (el.closest('.hero')) el.style.setProperty('--i', [...el.parentNode.children].indexOf(el)); });
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.rv').forEach(el => rio.observe(el));

/* ---------- Avis Google (reproduits tels quels) ---------- */
const REVIEWS = [
  { n: 'katia Sun', r: 5, t: "Je tiens à remercier sincèrement le dicteur Gharbaoui pour son accompagnement et le suivi de ma maman. C’est un spécialiste compétent, sérieux et à l’écoute, qui sait prendre en considération les besoins de ses patients. Il fait preuve de professionnalisme et de réactivité, ce qui est très appréciable et rassurant pour notre famille. Nous apprécions sa disponibilité lorsqu’il est nécessaire d’avoir des réponses et son attention face aux préoccupations concernant la santé de ma maman. Je suis très satisfaite de son suivi et de la confiance que nous pouvons lui accorder. Je le recommande vivement à toute personne à la recherche d’un médecin compétent, humain et réactif🤲🏼 🤲🏼🤲🏼🤲🏼" },
  { n: 'Sara Latif', r: 5, t: "Une excellente expérience. Je tiens à remercier sincèrement le Docteur Jaouhar pour son accueil chaleureux, son professionnalisme, son écoute et sa bienveillance. Mon grand-père a été très satisfait de sa prise en charge et s’est senti rassuré et bien accompagné tout au long de la consultation.\n\nUn médecin à l’écoute de ses patients, humain et très professionnel. Je le recommande vivement et le remercie encore pour la qualité de son accompagnement. ⭐️⭐️⭐️⭐️⭐️" },
  { n: 'Jood A', r: 5, t: "Excellent médecin, professionnel, ponctuel et très à l’écoute. Il a pris le temps d’examiner mon père avec attention, de bien expliquer son état et de répondre à toutes nos questions. Je le recommande pour son sérieux, sa compétence et sa bienveillance." },
  { n: 'take it easy (kouki)', r: 5, t: "Docteur à l'écoute il répond lui même ses patients par téléphone il a bien pris en charge mon père.\nJe vous le recommande vivement et je le remercie pour son professionnalisme" },
  { n: 'Ahmed Zahir', r: 5, ar: true, t: "طبيب محترم ومهتم كان ضمن طاقم الذي رافق والدتي في الاسعاف الى المصحة ." },
  { n: 'Hack Compt', r: 5, t: "C est une personne incroyable et compétente" },
  { n: 'Hard Beats', r: 5, t: "Très bon docteur" },
  { n: 'trans mondial sayagh', r: 5, t: "Je le recommande vivement" },
  { n: 'saâd Salmi', r: 5, t: "Trés bon courage Jaouhar 👍" },
  { n: 'rahmouni elmehdi', r: 5, t: "Pro" },
  { n: 'Safouane Boukhris', r: 5, t: "Bon courage Dr Rharbaoui !" }
];
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const star = on => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" fill="${on ? '#465AC7' : 'none'}" stroke="#465AC7" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
  const card = (x, clone) => `
    <article class="rcard"${clone ? ' data-clone aria-hidden="true"' : ''}${x.v && !clone ? ` data-validate="${esc(x.v)}"` : ''}${x.cut && !clone ? ' data-validate="Avis tronqué : copier le texte complet depuis Google"' : ''}>
      <div class="rcard__top"><span class="rcard__av" aria-hidden="true">${esc(x.n.trim()[0].toUpperCase())}</span>
        <div><p class="rcard__name">${esc(x.n)}</p><p class="rcard__src">Avis Google</p></div></div>
      <div class="rcard__stars" role="img" aria-label="Note : ${x.r} sur 5">${[1, 2, 3, 4, 5].map(k => star(k <= x.r)).join('')}</div>
      <p class="rcard__txt${x.t.length > 320 ? ' is-long' : ''}"${x.ar ? ' dir="rtl" lang="ar"' : ''}>${esc(x.t).replace(/\n/g, '<br>')}</p>
      ${x.t.length > 320 ? `<button class="rcard__more" type="button" data-k="${esc(x.n)}"${clone ? ' tabindex="-1"' : ''} aria-expanded="false">Lire l’avis complet</button>` : ''}
    </article>`;
  const cols = [REVIEWS.filter((_, i) => i % 2 === 0), REVIEWS.filter((_, i) => i % 2 === 1)];
  const wall = $('#reviews-wall');
  const tracks = $$('.rtrack', wall);
  tracks.forEach((tr, k) => { tr.innerHTML = cols[k].map(x => card(x)).join('') + cols[k].map(x => card(x, true)).join(''); });

  // vitesse constante, quelle que soit la longueur de la colonne
  const SPEED = 26; // px par seconde
  const setDur = () => tracks.forEach(tr => {
    const horiz = getComputedStyle(tr).display === 'flex';
    const len = (horiz ? tr.scrollWidth : tr.scrollHeight) / 2;
    if (len > 0) tr.style.setProperty('--dur', (len / SPEED).toFixed(1) + 's');
  });
  const ro = new ResizeObserver(setDur); ro.observe(wall); tracks.forEach(t => ro.observe(t));
  // déplier un avis long : l'original et sa copie ensemble, pour garder une boucle sans saut
  wall.addEventListener('click', e => {
    const b = e.target.closest('.rcard__more'); if (!b) return;
    e.stopPropagation();
    const open = b.getAttribute('aria-expanded') !== 'true';
    $$('.rcard__more', wall).filter(x => x.dataset.k === b.dataset.k).forEach(x => {
      x.setAttribute('aria-expanded', open); x.textContent = open ? 'Réduire' : 'Lire l’avis complet';
      x.previousElementSibling.classList.toggle('is-open', open);
    });
  });
  if (document.fonts) document.fonts.ready.then(setDur);

  // pause hors écran (économie de batterie sur mobile)
  new IntersectionObserver(([e]) => wall.classList.toggle('is-off', !e.isIntersecting)).observe(wall);

  // bouton pause : accessibilité clavier et mobile
  const head = $('.reviews__head'), sec = $('#avis'), link = $('.btn', head);
  const ctrl = document.createElement('div'); ctrl.className = 'reviews__ctrl';
  link.replaceWith(ctrl); ctrl.appendChild(link);
  const pb = document.createElement('button');
  pb.className = 'reviews__pause'; pb.type = 'button'; pb.setAttribute('aria-pressed', 'false');
  const label = () => { const p = sec.classList.contains('is-paused'); pb.innerHTML = `<i aria-hidden="true">${p ? '&#9654;' : '||'}</i>${p ? 'Reprendre le défilement' : 'Mettre en pause'}`; pb.setAttribute('aria-pressed', p); };
  pb.addEventListener('click', () => { sec.classList.toggle('is-paused'); label(); });
  label(); ctrl.appendChild(pb);

  // mobile : un appui sur une rangée la met en pause, un second la relance
  $$('.rcol', wall).forEach(col => col.addEventListener('click', () => {
    if (matchMedia('(hover: none)').matches) col.classList.toggle('is-paused');
  }));
}

}
