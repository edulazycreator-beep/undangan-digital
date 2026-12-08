/* =========================================================
   Undangan Ariana & Raka — logic
   Ganti nomor WhatsApp & tanggal di bagian KONFIGURASI.
   ========================================================= */

/* ---------- KONFIGURASI ---------- */
const CONFIG = {
  waNumber: '6281234567890',
  weddingISO: '2027-03-20T08:00:00+07:00',
  eventTitle: 'Pernikahan Ariana & Raka',
  eventPlace: 'Pendopo Graha Asri, Jl. Kaliurang Km. 5, Sleman, Yogyakarta',
  storageKey: 'ar-ucapan-v1'
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- 1. Nama tamu dari URL (?to=Nama) ---------- */
(function guestName() {
  const params = new URLSearchParams(location.search);
  const raw = params.get('to') || params.get('kepada');
  if (!raw) return;
  const name = raw.replace(/[+_]/g, ' ').trim().slice(0, 60);
  if (!name) return;
  const el = $('#guestName');
  if (el) el.textContent = name;
  const input = $('#nama');
  if (input && !input.value) input.value = name;
  document.title = `Undangan untuk ${name} — Ariana & Raka`;
})();

/* ---------- 2. Buka undangan ---------- */
(function openInvitation() {
  const cover = $('#cover');
  const btn = $('#btnOpen');
  const body = document.body;
  if (!cover || !btn) return;

  const open = () => {
    body.classList.remove('locked');
    body.classList.add('opened');
    cover.classList.add('is-gone');
    setTimeout(() => { cover.style.display = 'none'; }, 900);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  btn.addEventListener('click', open);
  if (location.hash && location.hash.length > 1) open();
})();

/* ---------- 3. Hitung mundur ---------- */
(function countdown() {
  const target = new Date(CONFIG.weddingISO).getTime();
  const d = $('#cd-d'), h = $('#cd-h'), m = $('#cd-m'), s = $('#cd-s');
  if (!d) return;
  const pad = (n) => String(n).padStart(2, '0');

  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      d.textContent = h.textContent = m.textContent = s.textContent = '00';
      clearInterval(timer);
      return;
    }
    d.textContent = pad(Math.floor(diff / 86400000));
    h.textContent = pad(Math.floor(diff / 3600000) % 24);
    m.textContent = pad(Math.floor(diff / 60000) % 60);
    s.textContent = pad(Math.floor(diff / 1000) % 60);
  };
  tick();
  const timer = setInterval(tick, 1000);
})();

/* ---------- LANJUTAN ---------- */
