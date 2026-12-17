/* ============================================================
   CONFIGURACIÓN — AQUÍ CAMBIA SUS AUDIOS Y CARTAS
   1) Grabe sus audios en MP3 y guárdelos en la carpeta /audio
   2) Use el mismo nombre de archivo que aparece abajo (o cambie la ruta)
   3) Para añadir otro elemento, copie una línea y cambie sus datos
   ============================================================ */
const ITEMS = [
  { emoji:'🌹', label:'Flor',      title:'Una flor para usted',    audio:'audio/AUDIO.ogg' },
  { emoji:'🌷', label:'Flor',      title:'Otra flor para usted',   audio:'audio/AUDIO1.ogg' },
  { emoji:'🧸', label:'Osito',     title:'Un abrazo de osito',     audio:'audio/AUDIO2.ogg' },
  { emoji:'🧸', label:'Osito',     title:'Osito enamorado',        audio:'audio/AUDIO3.ogg' },
  { emoji:'❤️', label:'Corazón',   title:'Para su corazón',        audio:'audio/AUDIO4.ogg' },
  { emoji:'💖', label:'Corazón',   title:'Lo que siento por usted',audio:'audio/AUDIO5.ogg' },
  { emoji:'🦋', label:'Mariposa',  title:'Ánimo, mi Davi',         audio:'audio/AUDIO6.ogg' },
  { emoji:'🦋', label:'Mariposa',  title:'Usted puede con todo',   audio:'audio/AUDIO7.ogg' },
  { emoji:'⭐', label:'Estrella',  title:'Sorpresa de estrella',   audio:'audio/AUDIO8.ogg' },
  { emoji:'🌟', label:'Estrella',  title:'Otra sorpresa',          audio:'audio/AUDIO9.ogg' },
  { emoji:'💌', label:'Carta', title:'Mi primera carta', letter:
`Mi Davi:

Admiro cada parte de su ser, su manera de sonreír, su corazón, su inteligencia, sus esfuerzos y hasta esos pequeños detalles que quizá usted considera insignificantes, pero que para mí la hacen única.

No necesita ser perfecta para ser extraordinaria, mi niña. Para mí, su belleza también está en sus intentos, en sus ganas de salir adelante, en sus sueños y en esa fortaleza que demuestra incluso cuando tiene días difíciles.

Nunca permita que una mala experiencia, un mal día o las palabras de alguien le hagan olvidar lo increíble que es. Usted merece cosas bonitas, merece alcanzar sus sueños y merece sentirse orgullosa de la mujer en la que se está convirtiendo.

Si hay algo que deseo es seguir siendo testigo de cada uno de sus logros y recordarle, siempre que lo necesite, que tiene a alguien que cree muchísimo en usted.

La admiro, la valoro y me siento inmensamente afortunado de tenerla en mi vida. Nunca deje de brillar, mi Davi. ❤️
Su novio Sair ❤️` },
  { emoji:'💌', label:'Carta', title:'Otra carta para usted', letter:
`Mi Davi:

Quiero ser esa persona que le recuerde lo capaz que es, que celebre sus pequeños avances como si fueran los logros más grandes del mundo y que nunca se canse de decirle lo orgulloso que está de usted.

No puedo prometerle que todos los días serán perfectos, pero sí puedo decirle que mis sentimientos por usted son sinceros y que deseo seguir construyendo momentos hermosos a su lado.

Gracias por ser esa mujer tan increíble, por existir y por permitirme conocer ese corazón tan bonito que lleva dentro.

Y si alguna vez se pregunta cuánto la admiro, recuerde que hay alguien que mira sus esfuerzos, reconoce su valor y encuentra en usted muchísimas razones para sonreír.

La elegiría en los días bonitos, en los complicados y en todos los que todavía nos faltan por vivir. Con muchísimo cariño, para usted, mi Davi. ❤️

Siempre suyo ❤️` }
];
/* ========================= FIN DE LA CONFIGURACIÓN ========================= */

const $ = id => document.getElementById(id);
const audio = new Audio(); audio.preload = 'none';
let activeBtn = null;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Construir los elementos interactivos */
ITEMS.forEach(it => {
  const b = document.createElement('button');
  b.className = 'item';
  b.innerHTML = `${it.emoji}<small>${it.label}</small>`;
  b.setAttribute('aria-label', `${it.label}: ${it.title}`);
  b.onclick = () => it.letter ? openLetter(it) : play(it, b);
  $('grid').appendChild(b);
});

/* Audio: solo uno a la vez, nunca automático */
function play(it, btn) {
  if (activeBtn === btn && !audio.paused) return;       // ya suena
  stopAudio();
  activeBtn = btn;
  audio.src = it.audio;
  audio.currentTime = 0;
  btn.classList.add('on');
  $('nowTitle').textContent = it.title;
  $('player').hidden = false; $('bars').classList.remove('paused');
  setPP(true);
  audio.play().catch(() => {
    toast(`Aún no está el archivo ${it.audio}. Grábelo y guárdelo en la carpeta audio.`);
    stopAudio();
  });
  burst(btn);
}
function stopAudio() {
  audio.pause(); audio.removeAttribute('src');
  if (activeBtn) activeBtn.classList.remove('on');
  activeBtn = null; $('player').hidden = true;
}
function setPP(playing) {
  $('pp').textContent = playing ? '⏸' : '▶';
  $('pp').setAttribute('aria-label', playing ? 'Pausar' : 'Reanudar');
  $('bars').classList.toggle('paused', !playing);
  if (activeBtn) activeBtn.classList.toggle('on', playing);
}
$('pp').onclick = () => audio.paused ? audio.play() : audio.pause();
$('stop').onclick = stopAudio;
audio.onplay = () => setPP(true);
audio.onpause = () => { if (activeBtn) setPP(false); };
audio.onended = stopAudio;

/* Cartas */
function openLetter(it) {
  $('mTitle').textContent = it.title;
  $('mText').textContent = it.letter;
  $('modal').hidden = false; $('mClose').focus();
}
const closeLetter = () => $('modal').hidden = true;
$('mClose').onclick = closeLetter;
$('modal').onclick = e => { if (e.target.id === 'modal') closeLetter(); };
addEventListener('keydown', e => { if (e.key === 'Escape') closeLetter(); });

/* Caja de regalo */
$('gift').onclick = () => {
  const g = $('gift');
  if (g.classList.contains('open')) return;
  g.classList.add('open'); g.setAttribute('aria-expanded', 'true');
  $('giftHint').textContent = '';
  $('giftMsg').hidden = false;
  for (let i = 0; i < 14; i++) setTimeout(() => burst(g), i * 90);
  setTimeout(() => $('giftMsg').scrollIntoView({behavior:'smooth', block:'center'}), 400);
};

/* Corazones flotando */
const EMOJIS = ['❤️','💗','💕','🌸','✨','🦋'];
function floater(x, size) {
  const s = document.createElement('span');
  s.textContent = EMOJIS[Math.random() * EMOJIS.length | 0];
  s.style.left = (x ?? Math.random() * 100) + '%';
  s.style.fontSize = (size ?? 14 + Math.random() * 18) + 'px';
  s.style.animationDuration = (9 + Math.random() * 8) + 's';
  $('floaters').appendChild(s);
  setTimeout(() => s.remove(), 18000);
}
function burst(el) {
  if (reduce) return;
  const r = el.getBoundingClientRect();
  floater((r.left + r.width / 2) / innerWidth * 100, 22);
}
if (!reduce) { for (let i = 0; i < 6; i++) setTimeout(floater, i * 600); setInterval(floater, 1800); }

/* Aparición suave al desplazarse */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

let tt; function toast(m) {
  const t = $('toast'); t.textContent = m; t.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 4500);
}
