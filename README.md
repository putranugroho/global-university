# Global University Next.js Starter

Starter project untuk rebuild website university profile dari versi Emergent ke Next.js.

## Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- lucide-react

## Halaman yang sudah disiapkan

- Home
- About
- Programs
- Admissions
- Research
- Support Services
- International Students
- Contact
- Apply Now

## Menjalankan project

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`

## Struktur penting

```bash
app/
components/
data/
lib/
public/
```

## Catatan

- Data konten masih statis dan disimpan di folder `data/`
- Filter kategori di halaman Programs masih UI starter, belum interaktif
- Form Contact belum terhubung ke backend
- Asset gambar saat ini memakai remote image Unsplash untuk starter cepat

## Langkah lanjutan yang direkomendasikan

1. Ganti semua gambar dengan asset final kamu
2. Tambahkan mobile menu interaktif di navbar
3. Jadikan filter Programs interaktif
4. Sambungkan Contact form dan Apply form ke API
5. Rapikan spacing dan styling agar lebih mirip 1:1 dengan versi Emergent
