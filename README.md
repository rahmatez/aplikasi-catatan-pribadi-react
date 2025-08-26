# Aplikasi Catatan Pribadi

Aplikasi web sederhana untuk mengelola catatan pribadi yang dibuat menggunakan React.js.

## Fitur

### Kriteria Utama ✅

1. **Menampilkan Daftar Catatan** - Aplikasi menampilkan daftar catatan dengan data awal yang disediakan
2. **Menambahkan Catatan** - Pengguna dapat menambahkan catatan baru melalui form input
3. **Menghapus Catatan** - Pengguna dapat menghapus catatan dengan tombol hapus

### Kriteria Opsional ✅

1. **Fitur Pencarian Catatan** - Pengguna dapat mencari catatan berdasarkan judul
2. **Limit Karakter Judul** - Judul catatan dibatasi maksimal 50 karakter dengan counter
3. **Fitur Arsip Catatan** - Pengguna dapat mengarsipkan/memindahkan catatan

## Struktur Data

Setiap catatan memiliki struktur sebagai berikut:

```javascript
{
  id: number | string,
  title: string,
  body: string,
  archived: boolean,
  createdAt: string,
}
```

## Cara Menjalankan

1. Install dependencies:

```bash
npm install
```

2. Jalankan aplikasi:

```bash
npm start
```

3. Buka browser dan akses `http://localhost:3000`

## Teknologi yang Digunakan

- React.js
- CSS3
- JavaScript ES6+

## Struktur Komponen

```
NotesApp (Class Component)
├── NotesSearch (Class Component)
├── NotesInput (Class Component)
├── NotesList (Functional Component)
│   └── NoteItem (Functional Component)
```

## Cara Penggunaan

1. **Menambah Catatan**: Isi form "Buat Catatan" dengan judul dan isi catatan, lalu klik tombol "Buat"
2. **Mencari Catatan**: Gunakan kolom pencarian di header untuk mencari catatan berdasarkan judul
3. **Mengarsipkan Catatan**: Klik tombol "Arsipkan" pada catatan aktif untuk memindahkannya ke arsip
4. **Memindahkan dari Arsip**: Klik tombol "Pindahkan" pada catatan arsip untuk mengembalikannya ke catatan aktif
5. **Menghapus Catatan**: Klik tombol "Delete" untuk menghapus catatan secara permanen

## Fitur Detail

- **Limit Karakter**: Judul catatan dibatasi maksimal 50 karakter dengan penampilan sisa karakter
- **Responsive Design**: Aplikasi dapat digunakan di berbagai ukuran layar
- **Real-time Search**: Pencarian dilakukan secara real-time saat mengetik
- **Conditional Rendering**: Menampilkan pesan "Tidak ada catatan" jika tidak ada data

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
