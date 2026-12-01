# ERD DAN STRUKTUR DATA
# E-RAPOR SMP

## Versi Dokumen

| Item | Nilai |
|--------|--------|
| Nama Sistem | E-Rapor SMP |
| Jenjang | SMP |
| Database | Google Spreadsheet |
| Versi | 1.0 |
| Status | Final |

---

# 1. TUJUAN DOKUMEN

Dokumen ini menjelaskan:

- Struktur data sistem.
- Relasi antar entitas.
- Penempatan data pada spreadsheet.
- Dasar pengembangan backend Google Apps Script.
- Dasar pengembangan API dan frontend.

---

# 2. KONSEP DATABASE

Database dibagi menjadi 3 kelompok besar:

```text
MASTER DATA
│
├── Sekolah
├── Tahun Ajaran
├── Guru
├── Siswa
├── Kelas
├── Mata Pelajaran
├── Ekskul
└── Kokurikuler

TRANSAKSI
│
├── Nilai Akademik
├── Tujuan Pembelajaran
├── Kehadiran
├── Catatan Wali
├── Ekskul
├── Kokurikuler
└── Kenaikan Kelas

ARSIP
│
├── Alumni
├── Mutasi
└── Tahun Ajaran Lama
```

---

# 3. ENTITY RELATIONSHIP DIAGRAM (ERD)

## Gambaran Besar

```text
TAHUN_AJARAN
│
├── KELAS
│    │
│    ├── ANGGOTA_KELAS
│    │      │
│    │      └── SISWA
│    │
│    └── WALI_KELAS
│
├── PEMBELAJARAN
│     │
│     ├── GURU
│     └── MAPEL
│
├── NILAI_AKADEMIK
├── KEHADIRAN
├── EKSKUL_NILAI
├── KOKURIKULER_NILAI
└── CATATAN_WALI
```

---

# 4. MASTER DATA

---

# 4.1 SEKOLAH

## Tabel: sekolah

```text
id_sekolah (PK)
nama_sekolah
npsn
alamat
telepon
email
website
logo_url
```

Relasi:

```text
1 Sekolah
↓
Banyak Tahun Ajaran
```

---

# 4.2 KEPALA SEKOLAH

## Tabel: kepala_sekolah

```text
id_kepala (PK)

gelar_depan
nama
gelar_belakang

nip
niy

ttd_url

status_aktif

tanggal_mulai
tanggal_selesai
```

Relasi:

```text
1 Kepala Sekolah
↓
Banyak Tahun Ajaran
```

---

# 4.3 TAHUN AJARAN

## Tabel: tahun_ajaran

```text
id_tahun_ajaran (PK)

tahun_ajaran

semester

status_aktif

tanggal_mulai
tanggal_selesai
```

Contoh:

```text
2026/2027
Ganjil
```

---

# 4.4 GURU

## Tabel: guru

```text
id_guru (PK)

gelar_depan
nama
gelar_belakang

nip
niy

jenis_kepegawaian

username
password

aktif
```

Contoh:

```text
Dr.
Cucu Suwandana
S.Pd., M.Si.
```

---

# 4.5 USER ROLE

## Tabel: user_role

```text
id_user_role (PK)

id_guru (FK)

is_admin
is_wali_kelas
is_guru_mapel
is_pembina_ekskul
is_kepala_sekolah
```

Karena:

1 guru dapat memiliki banyak role.

Contoh:

```text
Guru Mapel
+
Wali Kelas
+
Pembina Ekskul
```

---

# 4.6 KELAS

## Tabel: kelas

```text
id_kelas (PK)

nama_kelas

tingkat

status_aktif
```

Contoh:

```text
7A
8B
9C
```

---

# 4.7 WALI KELAS

## Tabel: wali_kelas

```text
id_wali (PK)

id_tahun_ajaran (FK)

id_kelas (FK)

id_guru (FK)

tanggal_mulai
tanggal_selesai
```

Karena histori wali kelas harus tersimpan.

---

# 4.8 SISWA

## Tabel: siswa

```text
id_siswa (PK)

nis
nisn

nama_lengkap

tempat_lahir
tanggal_lahir

jenis_kelamin
agama

alamat

nomor_hp

foto_url
```

---

## Data Orang Tua

```text
nama_ayah
nama_ibu

hp_orangtua

pekerjaan_ayah
pekerjaan_ibu

alamat_orangtua
```

---

## Data Tambahan

```text
anak_ke
jumlah_saudara

status_dalam_keluarga

sekolah_asal

kelas_masuk

tanggal_diterima
```

---

## Status Siswa

```text
Aktif
Mutasi Masuk
Mutasi Keluar
Lulus
Keluar
```

Field:

```text
status_siswa
```

---

# 4.9 RIWAYAT KELAS

## Tabel: riwayat_kelas

```text
id_riwayat (PK)

id_siswa (FK)

id_tahun_ajaran (FK)

id_kelas (FK)

status

aktif
```

Contoh:

```text
7A
↓
8B
↓
9C
```

---

# 4.10 MATA PELAJARAN

## Tabel: mapel

```text
id_mapel (PK)

nama_mapel

singkatan

nomor_urut_rapor

aktif
```

Contoh:

```text
Nama      : Ilmu Pengetahuan Alam
Singkatan : IPA
```

---

# 4.11 PEMBELAJARAN

Relasi Guru dan Mapel.

## Tabel: pembelajaran

```text
id_pembelajaran (PK)

id_tahun_ajaran (FK)

id_guru (FK)

id_mapel (FK)

id_kelas (FK)
```

Karena:

- Guru bisa mengajar banyak mapel.
- Mapel bisa diampu banyak guru.

---

# 4.12 EKSTRAKURIKULER

## Tabel: ekstrakurikuler

```text
id_ekskul (PK)

nama_ekskul

aktif
```

---

# 5. TUJUAN PEMBELAJARAN

## Tabel: tujuan_pembelajaran

```text
id_tp (PK)

id_mapel (FK)

fase

tingkat

kode_tp

deskripsi_tp

aktif
```

Contoh:

```text
TP-01

Memahami konsep energi.
```

---

# 6. TRANSAKSI AKADEMIK

---

# 6.1 NILAI AKADEMIK

## Tabel: nilai_akademik

```text
id_nilai (PK)

id_tahun_ajaran (FK)

id_siswa (FK)

id_pembelajaran (FK)

nilai

status
```

Status:

```text
Draft
Final
```

---

# 6.2 CAPAIAN TP

## Tabel: capaian_tp

```text
id_capaian (PK)

id_nilai (FK)

id_tp (FK)

kategori
```

Kategori:

```text
Tercapai
Belum_Tercapai
```

---

Struktur ini digunakan untuk:

```text
SUDAH TERCAPAI

☑ TP-01
☑ TP-02

BELUM TERCAPAI

☑ TP-03
```

---

# 6.3 DESKRIPSI RAPOR

## Tabel: deskripsi_rapor

```text
id_deskripsi (PK)

id_nilai (FK)

deskripsi
```

Deskripsi hasil generate tetap disimpan agar bisa diedit guru.

---

# 7. KEHADIRAN

## Tabel: kehadiran

```text
id_kehadiran (PK)

id_tahun_ajaran (FK)

id_siswa (FK)

sakit

izin

alpha
```

---

# 8. CATATAN WALI KELAS

## Tabel: catatan_wali

```text
id_catatan (PK)

id_tahun_ajaran (FK)

id_siswa (FK)

catatan
```

---

# 9. KENAIKAN KELAS

## Tabel: kenaikan_kelas

```text
id_kenaikan (PK)

id_tahun_ajaran (FK)

id_siswa (FK)

keputusan
```

Nilai:

```text
Naik Kelas
Tinggal Kelas
Lulus
Mutasi
```

---

# 10. EKSKUL

---

# 10.1 ANGGOTA EKSKUL

## Tabel: anggota_ekskul

```text
id_anggota (PK)

id_tahun_ajaran (FK)

id_siswa (FK)

id_ekskul (FK)
```

Karena:

1 siswa dapat mengikuti banyak ekskul.

---

# 10.2 NILAI EKSKUL

## Tabel: nilai_ekskul

```text
id_nilai_ekskul (PK)

id_anggota (FK)

nilai

deskripsi
```

Nilai:

```text
A
B
C
D
```

---

# 11. KOKURIKULER

---

## Tabel: kokurikuler

```text
id_kokurikuler (PK)

nama_kegiatan

tema

aktif
```

---

## Tabel: anggota_kokurikuler

```text
id_anggota_kokurikuler (PK)

id_tahun_ajaran (FK)

id_siswa (FK)

id_kokurikuler (FK)
```

---

## Tabel: nilai_kokurikuler

```text
id_nilai_kokurikuler (PK)

id_anggota_kokurikuler (FK)

predikat

deskripsi
```

Predikat:

```text
SB
B
C
PB
```

---

# 12. MUTASI

## Tabel: mutasi

```text
id_mutasi (PK)

id_siswa (FK)

jenis_mutasi

tanggal_mutasi

sekolah_tujuan

keterangan
```

Jenis:

```text
Masuk
Keluar
```

---

# 13. ALUMNI

## Tabel: alumni

```text
id_alumni (PK)

id_siswa

tahun_lulus

keterangan
```

---

# 14. BACKUP

## Tabel: backup_log

```text
id_backup (PK)

tanggal_backup

nama_file

keterangan
```

---

# 15. STRUKTUR SPREADSHEET

## FILE 01_MASTER

```text
sekolah
kepala_sekolah
tahun_ajaran
guru
user_role
kelas
wali_kelas
siswa
riwayat_kelas
mapel
pembelajaran
ekstrakurikuler
kokurikuler
```

---

## FILE 02_TRANSAKSI

```text
tujuan_pembelajaran
nilai_akademik
capaian_tp
deskripsi_rapor

kehadiran
catatan_wali
kenaikan_kelas

anggota_ekskul
nilai_ekskul

anggota_kokurikuler
nilai_kokurikuler
```

---

## FILE 03_ARSIP

```text
mutasi
alumni
backup_log
```

---

# 16. RULE PENTING

1. Seluruh tabel menggunakan ID unik.

2. Tidak menggunakan nomor baris spreadsheet sebagai primary key.

3. Semua relasi menggunakan ID.

4. Histori tidak boleh dihapus.

5. Nilai Final tidak boleh diedit guru.

6. Administrator hanya dapat mengembalikan Final menjadi Draft.

7. PDF tidak disimpan permanen.

8. Dokumen dicetak langsung dari data transaksi.

9. Struktur ini menjadi dasar pembuatan Spreadsheet Generator pada Code.gs.

10. Seluruh pengembangan harus mengacu pada dokumen ERD ini.