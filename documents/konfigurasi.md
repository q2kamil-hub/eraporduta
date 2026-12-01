Berikut adalah konversi dokumen konfigurasi tersebut ke dalam format Markdown yang rapi dan terstruktur:

***

# KONFIGURASI SISTEM E-RAPOR SMPN 2 TALEGONG

**Versi Dokumen**

| Item | Nilai |
| :--- | :--- |
| Nama Sistem | E-Rapor SMP |
| Jenjang | SMP |
| Kurikulum | Kurikulum Merdeka |
| Arsitektur | Google Apps Script + Google Sheets |
| Frontend | HTML, CSS, JavaScript |
| Database | Google Spreadsheet |
| Penyimpanan File | Google Drive |
| Status Dokumen | Final Kebutuhan Sistem |
| Pemilik Sistem | Sekolah |
| Tanggal Penyusunan | - |

---

## 1. TUJUAN SISTEM

### 1.1 Latar Belakang
Sistem e-Rapor dikembangkan untuk membantu sekolah dalam:
* Mengelola data akademik.
* Mengelola penilaian peserta didik.
* Mencetak rapor.
* Mencetak leger.
* Mencetak buku induk.
* Mengelola transkrip nilai.
* Mengelola kokurikuler.
* Mengelola ekstrakurikuler.
* Mengelola arsip alumni.

### 1.2 Ruang Lingkup
Sistem hanya digunakan untuk:
* Satu Sekolah.
* Jenjang SMP.
* Kurikulum Merdeka.

---

## 2. ARSITEKTUR SISTEM

### 2.1 Frontend
**Teknologi:**
* HTML
* CSS
* JavaScript

**Tampilan:**
* Responsive Desktop
* Responsive Tablet
* Mobile Friendly

**Konsep UI:**
* Dashboard sederhana
* Sidebar di kiri
* Tabel berbasis spreadsheet
* Modal popup untuk form detail

### 2.2 Backend
**Menggunakan:**
* Google Apps Script

**Backend bertugas:**
* CRUD Data
* Otentikasi
* Validasi
* Generate PDF
* Backup Database

### 2.3 Database
**Menggunakan:**
* Google Spreadsheet

**Database dipisah menjadi:**
* **Database Master**
  * Berisi: Data sekolah, Data siswa, Data guru, Data kelas, Data mapel.
* **Database Transaksi**
  * Berisi: Nilai, Kehadiran, Ekskul, Kokurikuler.
* **Database Arsip**
  * Berisi: Alumni, Mutasi, Tahun Ajaran lama.

### 2.4 Penyimpanan File
Google Drive digunakan untuk:
* Logo Sekolah
* Logo Yayasan
* Foto Siswa
* TTD Kepala Sekolah
* TTD Wali Kelas
* Backup

**Catatan:** PDF rapor tidak disimpan permanen. PDF di-generate saat dibutuhkan.

---

## 3. ROLE DAN HAK AKSES

### 3.1 Administrator
**Hak akses:**
* Kelola seluruh master data
* Mengatur semester aktif
* Mengelola tahun ajaran
* Mengelola pengguna
* Cetak seluruh laporan
* Backup data
* Membuka kembali status final

**Tidak dapat:**
* Mengubah nilai mapel secara langsung

### 3.2 Guru Mapel
**Hak akses:**
* Mengelola TP
* Menginput nilai
* Menginput deskripsi
* Melihat nilai mapelnya sendiri

**Tidak dapat:**
* Mengubah nilai mapel lain

### 3.3 Wali Kelas
**Hak akses:**
* Melihat seluruh nilai siswa kelasnya
* Menginput kehadiran
* Menginput catatan wali kelas
* Mengelola kenaikan kelas
* Cetak rapor
* Cetak leger
* Cetak buku induk

**Tidak dapat:**
* Mengubah nilai mapel

### 3.4 Pembina Ekstrakurikuler
**Hak akses:**
* Menginput nilai ekskul
* Menginput deskripsi ekskul

### 3.5 Kepala Sekolah
**Hak akses:**
* Melihat statistik
* Melihat progres penilaian
* Cetak laporan

**Tidak dapat:**
* Mengubah data

---

## 4. TAHUN AJARAN

### 4.1 Tahun Ajaran
Contoh: 2026/2027

### 4.2 Semester
* Ganjil
* Genap

### 4.3 Semester Aktif
Ditentukan Administrator. Semua transaksi menggunakan semester aktif.

### 4.4 Salin Data Tahun Sebelumnya
Administrator dapat menyalin:
* Data sekolah
* Kepala sekolah
* Data guru
* Data mapel
* Data siswa aktif
* Data ekskul
* Data kokurikuler

---

## 5. DATA SEKOLAH

### 5.1 Identitas Sekolah
* Nama Sekolah
* NPSN
* Alamat
* Nomor Telepon
* Email
* Website

### 5.2 Kepala Sekolah
Disimpan berdasarkan tahun ajaran.
**Field:**
* Gelar Depan
* Nama
* Gelar Belakang
* NIP
* TTD

Contoh: Dr. Cucu Suwandana, S.Pd., M.Si.

---

## 6. DATA GURU

### 6.1 Biodata Guru
* Gelar Depan
* Nama
* Gelar Belakang
* NIP / NIY
* Jenis Guru

### 6.2 Username
* **ASN:** Menggunakan NIP
* **Non ASN:** Generate otomatis (Contoh: ahmadrahman, ahmadrizki)

### 6.3 Password
Default: `@guruduta123`

---

## 7. DATA SISWA

### 7.1 Data Wajib
* Nama Lengkap
* NIS
* NISN
* Tempat Lahir
* Tanggal Lahir
* Jenis Kelamin
* Agama
* Alamat
* Nomor HP
* Nama Ayah
* Nama Ibu
* Nomor HP Orang Tua
* Kelas Masuk
* Tanggal Diterima

### 7.2 Data Direkomendasikan
* Anak Ke
* Jumlah Saudara
* Status Dalam Keluarga
* Sekolah Asal
* Pekerjaan Ayah
* Pekerjaan Ibu
* Alamat Orang Tua

### 7.3 Data Opsional
* RT
* RW
* Kelurahan
* Kecamatan
* Kabupaten
* Provinsi
* Kode Pos
* Data Wali

### 7.4 Status Siswa
* Aktif
* Mutasi Masuk
* Mutasi Keluar
* Lulus
* Keluar

---

## 8. DATA KELAS
Format default: 7A, 7B, 8A, 8B, 9A.
Administrator dapat mengubah format.

---

## 9. DATA MATA PELAJARAN

### 9.1 Nama Lengkap
Contoh: Ilmu Pengetahuan Alam

### 9.2 Singkatan
Contoh: IPA
Digunakan pada: Leger, Grafik, Statistik

### 9.3 Nomor Urut Rapor
Ditentukan oleh administrator.
Contoh:
1. Pendidikan Agama Islam
2. Pendidikan Pancasila
3. Bahasa Indonesia
4. Matematika
5. IPA

---

## 10. TUJUAN PEMBELAJARAN
**Struktur:**
Mapel ? Fase ? Tingkat/Kelas ? Tujuan Pembelajaran
Dikelola Guru Mapel.

---

## 11. PENILAIAN AKADEMIK
**Format:**
| No | Nama | Nilai | Deskripsi |
| :--- | :--- | :--- | :--- |

### 11.1 Deskripsi
Bersumber dari checklist:
* **Sudah Tercapai**
  * [ ] TP 1
  * [ ] TP 2
* **Belum Tercapai**
  * [ ] TP 3
  * [ ] TP 4

**Rule:** TP yang dicentang pada satu kelompok otomatis tidak dapat dipilih pada kelompok lainnya.

---

## 12. KEHADIRAN
**Field:**
* Sakit
* Izin
* Alpha

---

## 13. EKSTRAKURIKULER
**Field:**
* Ekskul
* Nilai
* Deskripsi

**Nilai:** A, B, C, D
Diinput oleh Pembina Ekskul.

---

## 14. KOKURIKULER
**Field:**
* Predikat
* Deskripsi

**Predikat:** SB, B, C, PB

---

## 15. WORKFLOW NILAI
**Status:** Draft ? Final
Final dapat dikembalikan menjadi Draft oleh Administrator.

---

## 16. CETAK RAPOR

**Fitur:**
* Cetak Individu
* Cetak Massal
* Generate PDF

**Opsi Cetak:**
* **Nomor Rapor:** Ditampilkan / Tidak Ditampilkan
* **Foto Siswa:** Tampilkan / Sembunyikan
* **TTD:** Scan / Basah
* **Tempat dan Tanggal:** Contoh: Bandung, 20 Juni 2027

---

## 17. LEGER
Menggunakan singkatan mapel.

---

## 18. BUKU INDUK
Menggunakan histori permanen.

---

## 19. TRANSKRIP
Nilai seluruh semester.

---

## 20. MUTASI
* Mutasi Masuk
* Mutasi Keluar
* Histori Mutasi

---

## 21. ALUMNI
Data dipindahkan ke arsip. Tetap dapat dicari dan dicetak kembali.

---

## 22. BACKUP
**Jenis:** Manual
Administrator menekan: "Backup Sekarang"
**Hasil:** Salinan Spreadsheet

---

## 23. STRUKTUR GOOGLE DRIVE
* `Logo/`
* `FotoSiswa/`
* `TTDKepsek/`
* `TTDWali/`
* `Backup/`

---

## 24. ROADMAP PENGEMBANGAN

**Fase 1 - Pondasi**
* Login
* Hak Akses
* Data Sekolah
* Data Guru
* Data Siswa
* Data Kelas
* Data Mapel
* *Target: MVP*

**Fase 2 - Akademik**
* TP
* Nilai
* Kehadiran
* Ekskul
* Kokurikuler

**Fase 3 - Cetak**
* Rapor
* Leger
* Buku Induk
* Transkrip

**Fase 4 - Arsip**
* Mutasi
* Alumni
* Backup

**Fase 5 - Penyempurnaan**
* Statistik
* Grafik
* Optimasi performa
* Audit validasi data

---

## 25. CATATAN PENTING
1. Sistem hanya untuk satu sekolah.
2. Tidak terhubung dengan Dapodik.
3. Tidak ada akun siswa.
4. Tidak ada akun orang tua.
5. PDF tidak disimpan permanen.
6. Nilai akademik menggunakan angka.
7. Tidak menggunakan ranking.
8. Seluruh histori semester disimpan permanen.
9. Semua perubahan struktur data harus mengacu pada dokumen ini.
10. Dokumen ini menjadi acuan utama pengembangan frontend, backend, spreadsheet, dan deployment.

## 25. CATATAN PENTING TEKNIS
- Pengembangan frontend dilakukan secara lokal (localhost) sebelum di-push ke repository GitHub.
- Untuk link/ path relatif di HTML, gunakan format **`./`** (forward slash).
- File `.htaccess` hanya digunakan untuk environment localhost (Apache/XAMPP) dan akan diabaikan oleh Google Apps Script saat deploy.
- `Code.gs` dikelola dan diupload secara manual melalui editor script.google.com, tidak melalui repository GitHub.
- Frontend: Localhost -> deploy -> repo github
- Backend: GAS