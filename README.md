# SISTEM MANAJEMEN SARANA DAN PRASARANA (SIM-SARPRAS)
Sistem Pengelolaan Aset, Peminjaman, Pemeliharaan, dan Pelaporan Sarana & Prasarana Kampus / Organisasi berbasis Full-Stack Web.

---

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, React Router v7, Framer Motion, Lucide Icons, Canvas Confetti
- **Backend**: Node.js, Express.js (REST API, JWT Authentication, CORS, Morgan)
- **Database**: MySQL / MariaDB (XAMPP)

---

## 🚀 Cara Menjalankan Aplikasi via NPM

### Opsi 1: Menjalankan Sekaligus (1 Perintah)
Buka terminal di root folder project (`d:\PEMROGRAMAN II`), lalu jalankan:

```bash
npm run dev
```

> Perintah ini akan menjalankan Backend (`http://localhost:5000`) dan Frontend Vite (`http://localhost:5173`) secara bersamaan dengan label warna pada terminal.

---

### Opsi 2: Menjalankan Terpisah (2 Terminal)

#### Terminal 1 — Backend API
```bash
cd backend
npm run dev
```
*Backend berjalan di: [http://localhost:5000](http://localhost:5000)*

#### Terminal 2 — Frontend UI
```bash
cd frontend
npm run dev
```
*Frontend berjalan di: [http://localhost:5173](http://localhost:5000)*

---

## 🗄️ Konfigurasi Database (MySQL XAMPP)
1. Pastikan modul **MySQL** di XAMPP Control Panel sudah dalam status **Running** (port `3306`).
2. Database `sarpras_db` telah dibuat dan diisi data seed lengkap.
3. Jika perlu mengimpor ulang secara manual melalui phpMyAdmin:
   - Buat database: `sarpras_db`
   - Import skema: [database/schema.sql](file:///d:/PEMROGRAMAN%20II/database/schema.sql)
   - Import data awal: [database/seed.sql](file:///d:/PEMROGRAMAN%20II/database/seed.sql)

---

## 🔑 Akun Bawaan untuk Uji Coba (Login)

Semua akun default menggunakan password: `password123`  
*(Pada halaman login juga disediakan **Tombol 1-Klik** untuk langsung memilih akun demo)*

| Peran (Role) | Username | Password | Deskripsi Hak Akses |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin` | `password123` | Akses penuh — login sebagai **Syafril Ahwal, S.Kom** (CRUD Aset, Manajemen User, Approval Peminjaman, Laporan) |
| **Staff Sarpras** | `staff_sarpras` | `password123` | Verifikasi fisik & pengembalian, perbaikan/maintenance, cetak laporan |
| **Peminjam (Dosen)** | `dosen_eko` | `password123` | Pengajuan peminjaman barang/ruang, melihat riwayat peminjaman pribadi |
| **Peminjam (Mahasiswa)** | `mhs_budi` | `password123` | Pengajuan peminjaman alat multimedia/laboratorium |

---

## 📋 Fitur yang Tersedia
1. **Dashboard Eksekutif**: Metrik total unit aset, nilai aset, distribusi kondisi, aktivitas terbaru, dan shortcut aksi cepat.
2. **Manajemen Sarana & Prasarana**: Pencarian multi-kriteria (kategori, lokasi gedung, kondisi, status), detail barcode/QR Code, serta modal tambah/ubah barang.
3. **Sistem Peminjaman (Loans)**: Pengajuan permohonan peminjaman, alur persetujuan (*Pending -> Approved / Rejected*).
4. **Verifikasi Pengembalian & Denda (Returns)**: Pencatatan kondisi barang saat kembali, denda/ganti rugi otomatis, dan pembaruan stok.
5. **Pemeliharaan & Perbaikan (Maintenance)**: Tiket perbaikan aset rusak, estimasi biaya, dan pelacakan teknisi.
6. **Laporan & Rekapitulasi (Reports)**: Rekapitulasi resmi, ekspor data ke file CSV, dan tampilan ramah cetak (*Print Friendly*).
7. **Manajemen Pengguna (Users)**: Kelola akun Administrator, Staff Pengelola, dan Peminjam.
