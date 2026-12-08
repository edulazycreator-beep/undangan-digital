# Undangan Digital — Ariana & Raka

Website undangan pernikahan satu halaman. HTML/CSS/JS murni, tanpa build step, siap dipasang di GitHub Pages.

**Demo:** https://edulazycreator-beep.github.io/undangan-digital/

## Isi halaman

1. **Cover** — nama tamu otomatis dari URL, tombol buka undangan
2. **Pembuka & Mempelai** — ayat, foto/ilustrasi, nama kedua mempelai + orang tua
3. **Acara** — akad & resepsi, tombol simpan kalender (.ics), hitung mundur
4. **Dress code** — palet warna yang diminta
5. **Lokasi** — alamat, tombol Google Maps, tombol salin alamat
6. **Cerita** — linimasa perjalanan (opsional)
7. **RSVP** — form konfirmasi kehadiran, terkirim ke WhatsApp
8. **Buku ucapan** — doa & pesan tamu (tersimpan di perangkat tamu)
9. **Hadiah** — rekening/e-wallet dengan tombol salin, alamat kirim kado
10. **Penutup** — doa & salam keluarga

## Cara mengganti data

### 1. Nama tamu per undangan
Bagikan tautan dengan parameter `?to=`:

```
https://edulazycreator-beep.github.io/undangan-digital/?to=Budi%20Santoso
```

Nama akan muncul di cover dan otomatis terisi di form RSVP.

### 2. Teks nama, tanggal, lokasi
Edit `index.html`, cari bagian yang ingin diubah (`<h1>`, `#acara`, `#lokasi`).

### 3. Nomor WhatsApp & tanggal hitung mundur
Buka `script.js`, ubah bagian paling atas:

```js
const CONFIG = {
  waNumber: '6281234567890',   // ganti nomor WhatsApp (format 62...)
  weddingISO: '2027-03-20T08:00:00+07:00',
  ...
};
```

### 4. Nomor rekening hadiah
Edit `index.html` di bagian `#hadiah`. Setiap tombol salin punya atribut `data-copy="isi yang disalin"`.

### 5. Warna & font
Semua token ada di `style.css` bagian `:root` (warna ivory, hijau tua, sage, champagne, font serif + sans).

## Struktur file

```
index.html   struktur & teks undangan
style.css    seluruh tampilan (mobile-first, responsif)
script.js    cover, countdown, kalender, salin, RSVP, animasi
```

## Publikasi

Repo ini sudah memakai branch `main` dan folder root. Aktifkan di **Settings → Pages → Source: Deploy from a branch → main / (root)**.

## Catatan

Buku ucapan menyimpan pesan di `localStorage` masing-masing tamu (tanpa server). Bila ingin semua tamu melihat ucapan yang sama, perlu backend kecil (mis. Google Form/Sheets atau Supabase) — hubungi pembuat untuk menambahkannya.
