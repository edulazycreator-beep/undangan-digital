# CATATAN PROYEK — undangan-digital

## Ringkasan
Undangan pernikahan statis satu halaman untuk Ariana & Raka (data contoh).
Repo: `edulazycreator-beep/undangan-digital` — HTML/CSS/JS murni, GitHub Pages root.

## Struktur
- `index.html` — cover, pembuka, mempelai, acara, dress code, lokasi, cerita, RSVP, buku ucapan, hadiah, penutup, footer, nav bawah
- `style.css` — token `:root` (ivory/hijau tua/sage/champagne), mobile-first, 568 baris
- `script.js` — CONFIG (waNumber, weddingISO), nama tamu dari `?to=`, buka cover, countdown, .ics kalender, salin + toast, RSVP localStorage + WhatsApp, reveal, nav aktif

## Keputusan desain
- Tanpa foto asli: ornamen botani CSS/SVG + tipografi serif (hindari gambar gagal).
- Ikon: sprite SVG Lucide inline di `index.html` (`#i-house`, `#i-calendar-days`, dll.).
- Font via Google Fonts (Cormorant Garamond + Jost).

## Pelajaran
- Payload `github_write_files` / `edit_file` yang panjang (~8k karakter) terpotong → JSON invalid. Tulis file besar bertahap: buat file kecil, lalu tambah bagian lewat `github_edit_file` dengan penanda unik.
- `generate_image` & `local_image` tidak tersedia/timeout di lingkungan ini → pakai CSS/SVG untuk visual.
- `ui_icon` perlu `search` dulu; nama ikon harus persis (mis. `lucide/instagram` tidak ada).
- `github_edit_file` butuh `repo` di parameter langsung (bukan hanya di dalam JSON string).
