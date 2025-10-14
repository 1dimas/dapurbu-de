# TODO: Implement Mobile-First E-commerce UI (dapurbu-de)

**Status:** Ready to implement — saya sudah menganalisis `globals.css`, `app/page.tsx`, dan `components/ProductsSection.tsx`. Berikut rencana terperinci dan daftar tugas yang akan saya kerjakan langsung.

> Asumsi umum:
>
> * Palet warna akan mengikuti variabel yang ada di `globals.css` (mis. `--primary`, `--accent`, `--bg`, `--text`). Jika nama variabel beda, saya akan reuse nilai yang tersedia.
> * Data produk diambil dari `ProductsSection.tsx`. Jika belum ada API, saya buat fallback array sample di `data/products.sample.ts`.
> * State keranjang (cart) menggunakan React Context + localStorage agar persist di reload.

---

## Tujuan utama

1. Tambah komponen `ProductCard`, `MobileNav`, dan `StickyCart`.
2. Ubah `app/page.tsx` jadi responsive mobile-first grid.
3. Gunakan `next/image` untuk optimisasi gambar.
4. Ikuti palette warna yang sudah ada.
5. Accessibility & performance: tombol touch-friendly (>=44px), aria-label, focus states, lazy loading image.
6. Tambah util `utils/formatCurrency.ts` untuk format IDR.
7. Tambah test minimal untuk `ProductCard`.

---

## Daftar file yang akan dibuat / diubah

### Baru

* `components/ProductCard.tsx`  — komponen kartu produk.
* `components/MobileNav.tsx`    — bottom navigation untuk mobile.
* `components/MobileNav.tsx`    — bottom navigation untuk mobile.
* `components/StickyCart.tsx`   — mini cart sticky.
* `context/CartContext.tsx`     — provider state cart (add/remove, qty, persist localStorage).
* `utils/formatCurrency.ts`    — format number ke `Rp 25.000`.
* `data/products.sample.ts`    — sample produk (jika repo belum punya sumber data terpusat).
* `styles/responsive.css` atau update `globals.css` — breakpoint & utility responsive.
* `__tests__/ProductCard.test.tsx` — test render & click.
* `TODO.md` (this file)

### Diubah

* `app/page.tsx` — gunakan grid responsive & ProductCard.
* `components/ProductsSection.tsx` — sesuaikan untuk memakai `ProductCard` dan lazy loading.
* `globals.css` — (minor) reuse existing variables; tambah beberapa utility jika perlu.

---

## Detail implementasi (step-by-step)

### Step 1 — Setup utilities & sample data

* Buat `utils/formatCurrency.ts`

  ```ts
  export function formatIDR(value: number) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
  }
  ```
* Jika perlu, buat `data/products.sample.ts` berisi 6-12 produk contoh.

### Step 2 — ProductCard

* Props: `{ id, title, price, imageUrl, tags?, inStock? }`
* Gunakan `next/image` dengan `width`/`height` atau `fill` + parent `aspect-ratio` agar menghindari CLS.
* Tombol `Tambah ke Keranjang` lebar penuh, height >= 44px, `aria-label` jelas.
* Truncate judul satu baris.

### Step 3 — Cart Context

* Implement `CartContext` menyimpan array items `{id, title, price, qty, imageUrl}`.
* Methods: `addItem`, `removeItem`, `updateQty`, `clearCart`.
* Persist ke `localStorage` (sync on change).
* Expose `cartCount` dan `cartTotal`.

### Step 4 — StickyCart & MobileNav

* `StickyCart` muncul ketika `cartCount>0`, ringkasan 1-3 item dan tombol Checkout.
* `MobileNav` fixed bottom, beri body `padding-bottom: 72px` untuk menghindari overlap.
* Pastikan `StickyCart` berada di atas `MobileNav` (z-index).

### Step 5 — Responsive Grid & page.tsx

* Mobile-first CSS: grid-template-columns: `1fr` (<=640px), `repeat(2,1fr)` (641–1024px), `repeat(3,1fr)` (>1024px).
* Gap konsisten (12–20px) dan padding container 16–32px sesuai breakpoint.

### Step 6 — Accessibility & perf

* Semua interactive elements dengan `aria-label`, `role` jika perlu.
* Gambar non-hero `loading="lazy"`.
* `rel="noopener noreferrer"` untuk external links.

### Step 7 — Tests

* `__tests__/ProductCard.test.tsx`:

  * render check title & price
  * clicking add to cart triggers callback

### Step 8 — Final QA & PR

* Jalankan `npm run dev` dan cek halaman di Chrome DevTools mobile emulation.
* Run `npm test`.
* Siapkan PR patch + deskripsi (commit message seperti `feat(ui): responsive mobile-first layout + product card, mobile nav, sticky cart`).

---

## Detail teknis penting & keputusan yang saya ambil (bila tidak ada instruksi lain)

* **Cart persistence**: localStorage supaya user tetap lihat cart saat reload. Jika nanti backend ada, sync bisa ditambahkan.
* **State management**: React Context cukup untuk scope ini. Jika repo sudah pakai Zustand/Redux, saya dapat adaptasi.
* **Style approach**: saya akan reuse `globals.css` (CSS biasa). Jika repo memakai Tailwind atau CSS Modules, saya akan sesuaikan implementasinya.
* **Images**: gunakan `next/image` agar Next.js otomatis optimizes. Saya akan pastikan width/height ada untuk menghindari layout shift.

---

## Cara test lokal (quick run)

1. `npm install`
2. `npm run dev`
3. Buka `http://localhost:3000`
4. Toggle device toolbar (Chrome DevTools) → cek grid, tombol, sticky cart, mobile nav.
5. `npm run test` untuk unit test.

---

Jika semua ini cocok, saya akan lanjut implementasi langsung: membuat file-file di atas, commit patch, dan menaruh note implementasi untuk setiap file.

Kalau ada preferensi khusus (contoh: pakai Zustand, atau mau cart tersimpan ke IndexedDB instead of localStorage, atau mau default tombol warna hex tertentu), sebutkan sekarang — kalau tidak, saya akan mulai implementasi sesuai rencana.

---

*Dibuat otomatis oleh assistant — mulai implementasi jika tak ada perubahan yang diminta.*
