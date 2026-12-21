# Ruang Seduh

Situs demo statis kedai kopi, dibuat dengan HTML, CSS, JavaScript, dan Three.js. Vite hanya mengemas Three.js saat build; halaman ditulis sebagai HTML biasa. Seluruh identitas, teks, dan visual bersifat fiktif/orisinal.

## Lokal

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

## Deploy Netlify

Hubungkan repository ke Netlify. `netlify.toml` menetapkan build `npm run build` dan output `dist`. Bisa juga deploy manual setelah `npm run build`, dengan `dist` sebagai publish directory.

## Demo admin

Pilih **Admin demo** di footer. Email: `admin`; password: `admin`. Admin dapat mengubah menu, cerita hero, dan lokasi. Perubahan tersimpan hanya pada browser/perangkat tersebut; **tidak tersinkron ke klien lain dan tidak mengubah situs publik**. Kredensial berada di JavaScript frontend, bukan autentikasi sungguhan.

Konten contoh kota, alamat, jam buka, layanan, harga, dan mitra bukan lokasi/layanan nyata. Ganti dengan data yang telah diverifikasi sebelum publikasi. Gambar dari Unsplash dan Google Fonts memerlukan koneksi internet.
