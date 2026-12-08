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

/* ---------- 4. Unduh file kalender (.ics) ---------- */
(function calendarFile() {
  const link = $('#btnCalendar');
  if (!link) return;
  const fmt = (dt) => dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const start = new Date(CONFIG.weddingISO);
  const end = new Date(start.getTime() + 7 * 3600000);
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ArianaRaka//Undangan//ID',
    'BEGIN:VEVENT', 'UID:' + start.getTime() + '@undangan-ari-raka',
    'DTSTAMP:' + fmt(new Date()), 'DTSTART:' + fmt(start), 'DTEND:' + fmt(end),
    'SUMMARY:' + CONFIG.eventTitle, 'LOCATION:' + CONFIG.eventPlace,
    'DESCRIPTION:Akad Nikah 08.00-10.00 WIB, Resepsi 11.00-15.00 WIB',
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  link.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
})();

/* ---------- 5. Toast + tombol salin ---------- */
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(function () { t.classList.remove('show'); }, 2200);
}

document.addEventListener('click', async function (e) {
  const btn = e.target.closest('.copy');
  if (!btn) return;
  const text = btn.dataset.copy || '';
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  btn.classList.add('done');
  const label = btn.textContent.trim();
  btn.innerHTML = '<svg aria-hidden="true"><use href="#i-check"></use></svg> Tersalin';
  toast('Berhasil disalin');
  setTimeout(function () {
    btn.classList.remove('done');
    btn.innerHTML = '<svg aria-hidden="true"><use href="#i-copy"></use></svg> ' + label;
  }, 2200);
});

/* ---------- 6. RSVP + buku ucapan ---------- */
(function rsvp() {
  const form = $('#rsvpForm');
  if (!form) return;
  const list = $('#wishList');
  const count = $('#wishCount');
  const status = $('#formStatus');
  const statusText = $('#formStatusText');

  const load = function () {
    try { return JSON.parse(localStorage.getItem(CONFIG.storageKey)) || []; }
    catch (err) { return []; }
  };
  const save = function (arr) {
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(arr.slice(0, 60))); } catch (err) {}
  };
  const esc = function (str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  const render = function () {
    const data = load();
    if (count) count.textContent = data.length + ' ucapan';
    if (!data.length) {
      list.innerHTML = '<p class="wishes__empty">Belum ada ucapan. Jadilah yang pertama memberi doa.</p>';
      return;
    }
    list.innerHTML = data.map(function (w) {
      const badge = w.hadir === 'Tidak hadir' ? ' wish__badge--no' : '';
      return '<article class="wish">' +
        '<div class="wish__top"><span class="wish__name">' + esc(w.nama) + '</span>' +
        '<span class="wish__badge' + badge + '">' + esc(w.hadir) + '</span></div>' +
        (w.pesan ? '<p>' + esc(w.pesan) + '</p>' : '') +
        '</article>';
    }).join('');
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const namaEl = $('#nama');
    const nama = namaEl.value.trim();
    if (nama.length < 2) {
      namaEl.focus();
      status.classList.add('show');
      statusText.textContent = 'Mohon isi nama Anda dulu, minimal 2 huruf.';
      return;
    }
    const checked = form.querySelector('input[name="kehadiran"]:checked');
    const hadir = checked ? checked.value : 'Hadir';
    const jumlah = $('#jumlah').value;
    const pesan = $('#pesan').value.trim();

    const arr = load();
    arr.unshift({ nama: nama, hadir: hadir, jumlah: jumlah, pesan: pesan, waktu: Date.now() });
    save(arr);
    render();

    const teks = [
      'Assalamualaikum, saya ingin konfirmasi kehadiran.',
      '',
      'Nama: ' + nama,
      'Kehadiran: ' + hadir,
      'Jumlah tamu: ' + jumlah,
      pesan ? 'Ucapan: ' + pesan : '',
      '',
      '(Dikirim dari undangan Ariana & Raka)'
    ].filter(Boolean).join('\n');

    window.open('https://wa.me/' + CONFIG.waNumber + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');

    status.classList.add('show');
    statusText.textContent = 'Terima kasih, ' + nama.split(' ')[0] +
      '! Konfirmasi sudah disiapkan di WhatsApp — tinggal tekan kirim. Ucapan Anda tampil di buku tamu.';
    form.reset();
  });

  render();
})();

/* ---------- 7. Animasi muncul saat digulir ---------- */
(function reveals() {
  const items = $$('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();

/* ---------- 8. Status navigasi aktif ---------- */
(function activeNav() {
  const links = $$('.nav a');
  const sections = links.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const id = '#' + entry.target.id;
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(function (s) { io.observe(s); });
})();
