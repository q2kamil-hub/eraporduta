# ROADMAP CODING
# E-RAPOR SMP

## Versi Dokumen

| Item | Nilai |
|--------|--------|
| Nama Sistem | E-Rapor SMP |
| Platform | Google Apps Script |
| Frontend | HTML, CSS, JavaScript |
| Database | Google Spreadsheet |
| Status | Development Roadmap |
| Prioritas | MVP → Production |

---

# 1. TUJUAN ROADMAP

Dokumen ini menjadi panduan pelaksanaan coding agar:

- Pengerjaan terstruktur.
- Tidak melompat-lompat fitur.
- Database stabil sejak awal.
- Frontend berkembang bertahap.
- Meminimalkan refactor besar.

---

# 2. STRATEGI PENGEMBANGAN

Pengembangan dilakukan dengan metode:

```text
Requirement
↓
Spreadsheet
↓
Apps Script API
↓
Authentication
↓
Master Data
↓
Akademik
↓
Cetak
↓
Arsip
↓
Optimasi
```

Prinsip:

```text
Backend dulu
Frontend kemudian
```

Karena seluruh fitur bergantung pada struktur data.

---

# 3. FASE 0 - PERSIAPAN PROJECT

## Target

Membentuk fondasi proyek.

---

## Struktur Repository

```text
erapor-smp/
│
├── docs/
│   ├── analisis_kebutuhan.md
│   ├── konfigurasi.md
│   ├── erd_struktur_data.md
│   ├── struktur_spreadsheet.md
│   └── roadmap_coding.md
│
├── frontend/
│
├── backend/
│
└── assets/
```

---

## Hasil Akhir

✅ Repository siap.

✅ Dokumentasi lengkap.

✅ Struktur folder terkunci.

---

# 4. FASE 1 - DATABASE GENERATOR

## Prioritas

★★★★★

---

## Tujuan

Membuat seluruh spreadsheet otomatis.

Administrator tidak perlu membuat sheet manual.

---

## Pekerjaan

### Code.gs

Buat fungsi:

```javascript
createMasterSpreadsheet()
```

---

Spreadsheet:

```text
01_MASTER_DATA
```

---

Buat fungsi:

```javascript
createTransactionSpreadsheet()
```

---

Spreadsheet:

```text
02_TRANSAKSI
```

---

Buat fungsi:

```javascript
createArchiveSpreadsheet()
```

---

Spreadsheet:

```text
03_ARSIP
```

---

## Output

Seluruh sheet otomatis terbentuk.

---

## Target Selesai

Minggu 1

---

# 5. FASE 2 - AUTENTIKASI

## Prioritas

★★★★★

---

## Tujuan

Membuat login seluruh pengguna.

---

## Fitur

### Login

```text
Username
Password
```

---

### Logout

---

### Session

---

### Validasi Role

Role:

```text
Admin
Guru
Wali
Pembina Ekskul
Kepala Sekolah
```

---

## Endpoint

```text
login
logout
checkSession
```

---

## Target

Minggu 1 - 2

---

# 6. FASE 3 - MASTER DATA

## Prioritas

★★★★★

---

## Modul Sekolah

### CRUD

```text
Data Sekolah
Kepala Sekolah
```

---

## Modul Tahun Ajaran

### CRUD

```text
Tahun Ajaran
Semester
```

---

### Semester Aktif

```text
Set Aktif
```

---

## Modul Guru

### CRUD

```text
Guru
```

---

### Username Otomatis

Contoh:

```text
ahmadrahman
ahmadrizki
```

---

### Reset Password

```text
@guruduta123
```

---

## Modul Siswa

### CRUD

```text
Data Siswa
```

---

### Upload Foto

Google Drive

---

## Modul Kelas

### CRUD

```text
Kelas
```

---

## Modul Mapel

### CRUD

```text
Mapel
```

---

### Singkatan Mapel

Contoh:

```text
IPA
MTK
IPS
```

---

### Nomor Urut Rapor

Contoh:

```text
1
2
3
4
```

---

## Target

Minggu 2 - 3

---

# 7. FASE 4 - MAPPING AKADEMIK

## Prioritas

★★★★★

---

## Mapping Guru

```text
Guru
↓
Mapel
↓
Kelas
```

---

## Mapping Wali Kelas

```text
Guru
↓
Kelas
```

---

## Mapping Pembina Ekskul

```text
Guru
↓
Ekskul
```

---

## Target

Minggu 3

---

# 8. FASE 5 - TUJUAN PEMBELAJARAN

## Prioritas

★★★★★

---

## Struktur

```text
Mapel
↓
Fase
↓
Tingkat
↓
TP
```

---

## CRUD

### Tambah TP

### Edit TP

### Hapus TP

---

## Target

Minggu 4

---

# 9. FASE 6 - PENILAIAN AKADEMIK

## Prioritas

★★★★★

---

## Halaman Input Nilai

Kolom:

```text
No
Nama
Nilai
Deskripsi
```

---

## Detail Deskripsi

### Sudah Tercapai

```text
☑ TP 1
☑ TP 2
```

---

### Belum Tercapai

```text
☑ TP 3
```

---

## Generator Deskripsi

Otomatis.

Guru dapat mengedit.

---

## Status

```text
Draft
Final
```

---

## Reopen

Admin Only.

---

## Endpoint

```text
saveGrade
generateDescription
finalizeGrade
reopenGrade
```

---

## Target

Minggu 4 - 5

---

# 10. FASE 7 - WALI KELAS

## Prioritas

★★★★★

---

## Kehadiran

```text
Sakit
Izin
Alpha
```

---

## Catatan Wali

---

## Monitoring Nilai

Read Only.

---

## Kenaikan Kelas

```text
Naik
Tinggal
Lulus
Mutasi
```

---

## Target

Minggu 5

---

# 11. FASE 8 - EKSTRAKURIKULER

## Prioritas

★★★★☆

---

## Master Ekskul

---

## Anggota Ekskul

---

## Nilai Ekskul

```text
A
B
C
D
```

---

## Deskripsi

---

## Target

Minggu 6

---

# 12. FASE 9 - KOKURIKULER

## Prioritas

★★★★☆

---

## Tema

---

## Kegiatan

---

## Peserta

---

## Nilai

```text
SB
B
C
PB
```

---

## Deskripsi

---

## Target

Minggu 6

---

# 13. FASE 10 - CETAK RAPOR

## Prioritas

★★★★★

---

## Template PDF

---

## Opsi Cetak

### Nomor Rapor

```text
Tampilkan
Tidak Tampilkan
```

---

### Foto

```text
Tampilkan
Tidak Tampilkan
```

---

### TTD

```text
Scan
Basah
```

---

### Tempat dan Titi Mangsa

```text
Bandung
20 Juni 2027
```

---

## Output

```text
PDF
```

---

## Target

Minggu 7

---

# 14. FASE 11 - LEGER

## Prioritas

★★★★★

---

## Fitur

### Cetak Leger

---

### Rekap Kelas

---

### Singkatan Mapel

Digunakan pada header.

---

## Target

Minggu 7

---

# 15. FASE 12 - BUKU INDUK

## Prioritas

★★★★☆

---

## Fitur

### Cetak Buku Induk

### Histori Kelas

### Histori Nilai

---

## Target

Minggu 8

---

# 16. FASE 13 - TRANSKRIP

## Prioritas

★★★★☆

---

## Fitur

### Nilai Semester 1-6

### Rekap Nilai

### Cetak PDF

---

## Target

Minggu 8

---

# 17. FASE 14 - MUTASI DAN ALUMNI

## Prioritas

★★★★☆

---

## Mutasi Masuk

---

## Mutasi Keluar

---

## Alumni

---

## Arsip

---

## Target

Minggu 9

---

# 18. FASE 15 - BACKUP

## Prioritas

★★★★☆

---

## Backup Spreadsheet

Manual.

Tombol:

```text
Backup Sekarang
```

---

## Restore

Cadangan.

---

## Target

Minggu 9

---

# 19. FASE 16 - DASHBOARD DAN STATISTIK

## Prioritas

★★★☆☆

---

## Statistik Admin

### Jumlah Guru

### Jumlah Siswa

### Jumlah Kelas

---

## Progress Pengisian Nilai

---

## Monitoring

---

## Dashboard Kepala Sekolah

Read Only.

---

## Target

Minggu 10

---

# 20. FASE 17 - OPTIMASI

## Prioritas

★★★★★

---

## Optimasi Query

---

## Optimasi Cache

---

## Optimasi Spreadsheet Read

---

## Batch Write

---

## Lazy Load

---

## Target

Minggu 10

---

# 21. FASE 18 - TESTING

## Unit Testing

```text
Login
Master Data
Nilai
Ekskul
Kokurikuler
```

---

## Integration Testing

```text
Guru
↓
Wali
↓
Cetak
```

---

## User Acceptance Test

User:

```text
Admin
Guru
Wali Kelas
Kepala Sekolah
```

---

# 22. RELEASE V1.0

## Fitur Wajib

✅ Login

✅ Role

✅ Guru

✅ Siswa

✅ Kelas

✅ Mapel

✅ TP

✅ Nilai

✅ Kehadiran

✅ Catatan Wali

✅ Ekskul

✅ Kokurikuler

✅ Rapor

✅ Leger

✅ Buku Induk

✅ Transkrip

✅ Alumni

✅ Mutasi

✅ Backup

---

# 23. CATATAN PENTING

1. Jangan membuat fitur baru sebelum fase sebelumnya selesai.

2. Struktur Spreadsheet tidak boleh diubah setelah Fase 3 selesai.

3. Semua endpoint mengacu pada dokumen `endpoint_apps_script.md`.

4. Semua perubahan requirement wajib memperbarui:
   - analisis_kebutuhan.md
   - konfigurasi.md
   - erd_struktur_data.md
   - struktur_spreadsheet.md
   - endpoint_apps_script.md

5. Fokus utama versi 1.0 adalah stabilitas, bukan estetika.

6. Optimasi dilakukan setelah seluruh fitur inti selesai.

7. MVP dianggap selesai setelah rapor pertama berhasil dicetak dengan data nyata sekolah.