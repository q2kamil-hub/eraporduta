# ANALISIS KEBUTUHAN SISTEM
# E-RAPOR SMP

## Versi Dokumen

| Item | Keterangan |
|--------|--------|
| Nama Sistem | E-Rapor SMP |
| Jenjang | SMP |
| Kurikulum | Kurikulum Merdeka |
| Platform | Web Based |
| Backend | Google Apps Script |
| Database | Google Spreadsheet |
| Penyimpanan File | Google Drive |
| Status | Requirement Final |
| Versi | 1.0 |

---

# 1. LATAR BELAKANG

Saat ini sekolah membutuhkan sistem e-Rapor yang:

- Tidak bergantung pada Dapodik.
- Dapat dikelola secara mandiri.
- Ringan dijalankan menggunakan Google Apps Script.
- Dapat digunakan dalam jangka panjang.
- Menyimpan histori seluruh data akademik peserta didik.
- Memudahkan guru dalam pengisian nilai dan pencetakan rapor.

Sistem dikembangkan khusus untuk satu sekolah sehingga desain difokuskan pada kesederhanaan, kemudahan penggunaan, dan performa.

---

# 2. TUJUAN SISTEM

## Tujuan Utama

Membangun aplikasi e-Rapor berbasis web yang mampu:

- Mengelola data sekolah.
- Mengelola data guru.
- Mengelola data siswa.
- Mengelola nilai akademik.
- Mengelola nilai ekstrakurikuler.
- Mengelola nilai kokurikuler.
- Mengelola kehadiran.
- Mengelola catatan wali kelas.
- Mengelola kenaikan kelas.
- Mengelola mutasi dan alumni.
- Mencetak berbagai dokumen akademik.

---

# 3. RUANG LINGKUP SISTEM

## Termasuk Dalam Sistem

### Data Master

- Data sekolah
- Data kepala sekolah
- Data guru
- Data siswa
- Data kelas
- Data mata pelajaran
- Data ekstrakurikuler
- Data kokurikuler
- Data tahun ajaran

### Data Transaksi

- Nilai mapel
- Tujuan pembelajaran
- Kehadiran
- Catatan wali kelas
- Nilai ekskul
- Nilai kokurikuler
- Kenaikan kelas

### Dokumen

- Rapor
- Leger
- Buku induk
- Transkrip
- Rekap nilai
- Statistik nilai

---

## Tidak Termasuk Dalam Sistem

- Integrasi Dapodik
- Login siswa
- Login orang tua
- Ranking siswa
- BK
- Pelanggaran siswa
- Prestasi siswa
- Portofolio siswa
- Integrasi WhatsApp
- Integrasi Email

---

# 4. PROFIL PENGGUNA

## Administrator

Jumlah awal:

- 1 administrator utama

Tugas:

- Kelola seluruh data master
- Kelola pengguna
- Kelola tahun ajaran
- Kelola mapping akademik
- Kelola cetak dokumen
- Backup data

---

## Guru Mata Pelajaran

Tugas:

- Mengelola tujuan pembelajaran
- Menginput nilai
- Mengelola deskripsi capaian

---

## Wali Kelas

Tugas:

- Mengelola data siswa
- Mengelola kehadiran
- Menginput catatan wali kelas
- Mengelola kenaikan kelas
- Monitoring seluruh nilai siswa
- Cetak rapor

---

## Pembina Ekstrakurikuler

Tugas:

- Input nilai ekskul
- Input deskripsi ekskul

---

## Kepala Sekolah

Tugas:

- Monitoring
- Melihat laporan
- Cetak laporan

Read Only.

---

# 5. KARAKTERISTIK SEKOLAH

| Item | Nilai |
|--------|--------|
| Jenjang | SMP |
| Jumlah Siswa | ± 200 |
| Guru | ± 18 |
| Wali Kelas | ± 9 |
| Sekolah | Tunggal |
| Kurikulum | Merdeka |

---

# 6. KEBUTUHAN DATA MASTER

## Data Sekolah

Menyimpan:

- Nama Sekolah
- NPSN
- Alamat
- Telepon
- Email
- Website

---

## Data Kepala Sekolah

Menyimpan:

- Gelar Depan
- Nama
- Gelar Belakang
- NIP
- NIY
- TTD Scan

Contoh:

```text
Dr.
Cucu Suwandana
S.Pd., M.Si.
```

---

## Data Guru

Menyimpan:

- Gelar Depan
- Nama
- Gelar Belakang
- NIP
- NIY
- Jenis Kepegawaian
- Username
- Password

---

## Data Kelas

Default:

```text
7A
7B
7C
8A
8B
8C
9A
9B
9C
```

Dapat diubah administrator.

---

## Data Mata Pelajaran

Menyimpan:

- Nama Lengkap
- Nama Singkatan
- Nomor Urut Rapor

Contoh:

| Nama Lengkap | Singkatan |
|-------------|------------|
| Ilmu Pengetahuan Alam | IPA |
| Matematika | MTK |

---

# 7. KEBUTUHAN DATA SISWA

## Data Wajib

- Nama Lengkap
- NIS
- NISN
- Tempat Lahir
- Tanggal Lahir
- Jenis Kelamin
- Agama
- Alamat
- Nomor HP
- Nama Ayah
- Nama Ibu
- Nomor HP Orang Tua
- Kelas Masuk
- Tanggal Diterima

Status:

Tidak boleh kosong.

---

## Data Direkomendasikan

- Anak Ke
- Jumlah Saudara
- Status Dalam Keluarga
- Sekolah Asal
- Pekerjaan Ayah
- Pekerjaan Ibu
- Alamat Orang Tua

Status:

Boleh disimpan kosong.

---

## Data Opsional

- RT
- RW
- Kelurahan
- Kecamatan
- Kabupaten
- Provinsi
- Kode Pos
- Data Wali

Status:

Tidak menghalangi proses penyimpanan.

---

# 8. KEBUTUHAN TAHUN AJARAN

## Tahun Ajaran

Contoh:

```text
2026/2027
```

---

## Semester

- Ganjil
- Genap

---

## Histori

Sistem wajib menyimpan histori:

- Tahun ajaran
- Semester
- Siswa
- Kelas
- Wali kelas
- Kepala sekolah
- Nilai

---

## Salin Data Tahun Sebelumnya

Data yang dapat disalin:

- Data sekolah
- Kepala sekolah
- Guru
- Siswa aktif
- Mapel
- Ekskul
- Kokurikuler

---

# 9. KEBUTUHAN AKADEMIK

## Tujuan Pembelajaran

Dibuat oleh Guru Mapel.

Struktur:

```text
Mapel
↓
Fase
↓
Tingkat/Kelas
↓
Tujuan Pembelajaran
```

---

## Nilai Akademik

Format:

```text
0 - 100
```

Tidak menggunakan predikat.

Tidak menggunakan ranking.

---

## Deskripsi Akademik

Sistem menggunakan:

### Sudah Tercapai

Checklist TP.

### Belum Tercapai

Checklist TP.

Satu TP tidak boleh tercentang di dua kelompok sekaligus.

---

## Deskripsi Otomatis

Sistem menyusun kalimat berdasarkan:

- TP tercapai
- TP belum tercapai

Guru dapat mengedit kembali hasil deskripsi.

---

# 10. KEBUTUHAN EKSTRAKURIKULER

Input oleh:

- Pembina Ekskul

Struktur:

| Ekskul | Nilai | Deskripsi |
|--------|--------|--------|

Nilai:

```text
A
B
C
D
```

---

# 11. KEBUTUHAN KOKURIKULER

Input oleh:

- Koordinator Kokurikuler

Struktur:

| Predikat | Deskripsi |
|--------|--------|

Predikat:

```text
SB
B
C
PB
```

---

# 12. KEBUTUHAN WALI KELAS

## Kehadiran

Field:

- Sakit
- Izin
- Alpha

---

## Catatan Wali Kelas

Teks bebas.

---

## Kenaikan Kelas

Pilihan:

- Naik Kelas
- Tinggal Kelas
- Lulus
- Mutasi

---

## Monitoring Nilai

Wali kelas dapat melihat seluruh nilai siswa kelasnya.

Tidak dapat mengubah nilai mapel.

---

# 13. WORKFLOW PENILAIAN

```text
Guru Input
↓
Draft
↓
Final
```

---

## Hak Administrator

Administrator dapat:

```text
Final
↓
Draft
```

Jika diperlukan perbaikan.

Administrator tidak dapat mengubah nilai secara langsung.

---

# 14. KEBUTUHAN CETAK

## Dokumen

- Rapor
- Leger
- Buku Induk
- Transkrip
- Rekap Nilai

---

## Opsi Cetak

### Nomor Rapor

- Ditampilkan
- Tidak Ditampilkan

---

### Foto Siswa

- Ditampilkan
- Tidak Ditampilkan

---

### Tanda Tangan

- Scan
- Basah

---

### Tempat dan Titi Mangsa

Contoh:

```text
Bandung,
20 Juni 2027
```

---

# 15. MUTASI DAN ALUMNI

## Status Siswa

- Aktif
- Mutasi Masuk
- Mutasi Keluar
- Lulus
- Keluar

---

## Arsip Alumni

Data tetap disimpan.

Dapat dicari kembali.

Dapat dicetak kembali.

---

# 16. BACKUP DAN PEMULIHAN

## Backup

Dilakukan manual oleh administrator.

Tombol:

```text
Backup Sekarang
```

---

## Hasil Backup

Salinan spreadsheet.

---

# 17. KEBUTUHAN UI

## Konsep

- Sederhana
- Cepat
- Mirip spreadsheet
- Tidak banyak popup
- Fokus produktivitas guru

---

## Target Perangkat

Prioritas:

1. Laptop
2. Desktop
3. Tablet

Mobile hanya akses darurat.

---

# 18. KEBUTUHAN NON-FUNGSIONAL

## Performa

Target:

- ≤ 200 siswa
- ≤ 20 guru

Tetap responsif menggunakan Google Sheets.

---

## Keamanan

- Login username dan password
- Session login
- Hak akses berbasis role

---

## Ketersediaan

Sistem dapat diakses selama:

- Google Spreadsheet aktif
- Google Apps Script aktif

---

# 19. ROADMAP PENGEMBANGAN

## Fase 1

Master Data

- Login
- Guru
- Siswa
- Kelas
- Mapel

---

## Fase 2

Transaksi Akademik

- TP
- Nilai
- Kehadiran

---

## Fase 3

Ekskul dan Kokurikuler

- Ekskul
- Kokurikuler

---

## Fase 4

Cetak Dokumen

- Rapor
- Leger
- Buku Induk
- Transkrip

---

## Fase 5

Arsip dan Backup

- Alumni
- Mutasi
- Backup

---

# 20. CATATAN PENTING

1. Sistem hanya digunakan oleh satu sekolah.

2. Tidak terintegrasi dengan Dapodik.

3. Tidak menyediakan akun siswa.

4. Tidak menyediakan akun orang tua.

5. PDF tidak disimpan permanen.

6. Dokumen PDF dibuat saat diperlukan.

7. Histori seluruh tahun ajaran wajib dipertahankan.

8. Semua struktur database, spreadsheet, dan API harus mengacu pada dokumen ini.

9. Administrator tidak boleh mengubah nilai secara langsung.

10. Dokumen ini menjadi acuan utama seluruh proses pengembangan sistem.