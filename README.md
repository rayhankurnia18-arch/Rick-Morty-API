# Rick & Morty API Dashboard - IF ELSE + Semua Card Clickable

Project React untuk modul Integrasi API Backend.

## Fitur

- Menggunakan Rick & Morty API.
- Mengambil data dari minimal 2 endpoint:
  - `/character`
  - `/location`
  - `/episode`
- Menggunakan IF ELSE API di `src/App.jsx`.
- Semua card bisa diklik:
  - Card karakter -> request detail `/character/{id}`
  - Card lokasi -> request detail `/location/{id}`
  - Card episode -> request detail `/episode/{id}`
- Search.
- Filter status, species, gender untuk karakter.
- Pagination dari API.
- Loading state.
- Error handling.
- POST dummy ke JSONPlaceholder.
- Responsive.

## Cara Menjalankan

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment Vercel

- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## Checklist Mahasiswa

- ✅ Bisa menjelaskan apa itu RESTful API
- ✅ Bisa membedakan method GET dan POST
- ✅ Bisa menggunakan useEffect untuk mengambil data
- ✅ Bisa menampilkan loading state dan error handling
- ✅ Bisa mengirim data melalui form ke backend
- ✅ Bisa melakukan deployment aplikasi React

## Ketentuan Tugas

| No | Ketentuan | Status |
|---|---|---|
| 1 | Mengambil data minimal 2 endpoint berbeda | ✅ Ya |
| 2 | Menampilkan data dalam bentuk card/grid | ✅ Ya |
| 3 | Memiliki fitur pencarian/search | ✅ Ya |
| 4 | Memiliki fitur filter berdasarkan kategori | ✅ Ya |
| 5 | Ada loading state dan error handling | ✅ Ya |
| 6 | Responsif/mobile friendly | ✅ Ya |
| 7 | Menggunakan Tailwind CSS atau CSS Module/CSS | ✅ Ya |
