# STRUKTUR SPREADSHEET
# E-RAPOR SMP

## Versi Dokumen

| Item | Nilai |
|--------|--------|
| Nama Sistem | E-Rapor SMP |
| Platform | Google Apps Script |
| Database | Google Spreadsheet |
| Struktur | Multi Spreadsheet |
| Status | Final |

---

# 1. TUJUAN DOKUMEN

Dokumen ini menjelaskan:

- Struktur file spreadsheet.
- Daftar sheet.
- Fungsi setiap sheet.
- Kolom setiap sheet.
- Hubungan antar sheet.
- Pedoman pembuatan otomatis melalui `Code.gs`.

---

# 2. ARSITEKTUR SPREADSHEET

Database dipisahkan menjadi 3 file spreadsheet utama.

```text
01_MASTER_DATA
│
├── Data Referensi
├── Data Sekolah
├── Data Guru
├── Data Siswa
├── Data Kelas
└── Data Mapel

02_TRANSAKSI
│
├── Nilai Akademik
├── Kehadiran
├── Ekskul
├── Kokurikuler
└── Catatan

03_ARSIP
│
├── Mutasi
├── Alumni
└── Backup Log
```

---

# 3. FILE 01_MASTER_DATA

File ini berisi seluruh data referensi utama.

---

# Sheet: sekolah

## Fungsi

Menyimpan identitas sekolah.

## Kolom

```text
id_sekolah
nama_sekolah
npsn
alamat
telepon
email
website
logo_sekolah_url
logo_yayasan_url
```

---

# Sheet: kepala_sekolah

## Fungsi

Menyimpan histori kepala sekolah.

## Kolom

```text
id_kepala

gelar_depan
nama
gelar_belakang

nip
niy

ttd_url

tanggal_mulai
tanggal_selesai

aktif
```

---

# Sheet: tahun_ajaran

## Fungsi

Menyimpan seluruh tahun ajaran.

## Kolom

```text
id_tahun_ajaran

tahun_ajaran

semester

tanggal_mulai
tanggal_selesai

aktif
```

Contoh:

```text
2026/2027
Ganjil
```

---

# Sheet: guru

## Fungsi

Menyimpan data guru.

## Kolom

```text
id_guru

gelar_depan
nama
gelar_belakang

nip
niy

jenis_kepegawaian

email

username
password

aktif
```

---

# Sheet: user_role

## Fungsi

Menyimpan hak akses guru.

## Kolom

```text
id_user_role

id_guru

is_admin
is_guru_mapel
is_wali_kelas
is_pembina_ekskul
is_kepala_sekolah
```

Contoh:

```text
TRUE
TRUE
TRUE
FALSE
FALSE
```

Artinya:

```text
Guru Mapel
+
Wali Kelas
+
Admin
```

---

# Sheet: kelas

## Fungsi

Menyimpan daftar kelas.

## Kolom

```text
id_kelas

nama_kelas

tingkat

aktif
```

Contoh:

```text
7A
7B
8A
8B
9A
```

---

# Sheet: wali_kelas

## Fungsi

Menyimpan histori wali kelas.

## Kolom

```text
id_wali

id_tahun_ajaran

id_kelas

id_guru

tanggal_mulai
tanggal_selesai
```

---

# Sheet: siswa

## Fungsi

Menyimpan biodata siswa.

---

## Kolom Identitas Wajib

```text
id_siswa

nis
nisn

nama_lengkap

tempat_lahir
tanggal_lahir

jenis_kelamin
agama

alamat

nomor_hp

nama_ayah
nama_ibu

nomor_hp_orangtua

kelas_masuk
tanggal_diterima
```

---

## Kolom Direkomendasikan

```text
anak_ke

jumlah_saudara

status_dalam_keluarga

sekolah_asal

pekerjaan_ayah
pekerjaan_ibu

alamat_orangtua
```

---

## Kolom Opsional

```text
rt
rw

kelurahan
kecamatan

kabupaten
provinsi

kode_pos

nama_wali
pekerjaan_wali
alamat_wali
nomor_hp_wali
```

---

## Kolom Sistem

```text
foto_url

status_siswa

aktif
```

Status:

```text
Aktif
Mutasi Masuk
Mutasi Keluar
Lulus
Keluar
```

---

# Sheet: riwayat_kelas

## Fungsi

Menyimpan histori kelas siswa.

## Kolom

```text
id_riwayat

id_siswa

id_tahun_ajaran

id_kelas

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

# Sheet: mapel

## Fungsi

Menyimpan daftar mapel.

## Kolom

```text
id_mapel

nama_mapel

singkatan

nomor_urut_rapor

aktif
```

Contoh:

```text
Ilmu Pengetahuan Alam
IPA
5
```

---

# Sheet: pembelajaran

## Fungsi

Mapping guru dan mapel.

## Kolom

```text
id_pembelajaran

id_tahun_ajaran

id_guru

id_mapel

id_kelas

aktif
```

---

# Sheet: ekstrakurikuler

## Fungsi

Master ekskul.

## Kolom

```text
id_ekskul

nama_ekskul

aktif
```

---

# Sheet: kokurikuler

## Fungsi

Master kokurikuler.

## Kolom

```text
id_kokurikuler

tema

nama_kegiatan

fase

aktif
```

---

# 4. FILE 02_TRANSAKSI

Berisi seluruh data akademik dan penilaian.

---

# Sheet: tujuan_pembelajaran

## Fungsi

Menyimpan TP setiap mapel.

## Kolom

```text
id_tp

id_mapel

fase

tingkat

kode_tp

deskripsi_tp

aktif
```

Contoh:

```text
TP-01

Memahami konsep energi
```

---

# Sheet: nilai_akademik

## Fungsi

Menyimpan nilai rapor.

## Kolom

```text
id_nilai

id_tahun_ajaran

id_siswa

id_pembelajaran

nilai

status
```

Status:

```text
Draft
Final
```

---

# Sheet: capaian_tp

## Fungsi

Menyimpan checklist TP.

## Kolom

```text
id_capaian

id_nilai

id_tp

kategori
```

Kategori:

```text
Tercapai
Belum_Tercapai
```

---

# Sheet: deskripsi_rapor

## Fungsi

Menyimpan deskripsi akhir rapor.

## Kolom

```text
id_deskripsi

id_nilai

deskripsi
```

---

# Sheet: kehadiran

## Fungsi

Data absensi siswa.

## Kolom

```text
id_kehadiran

id_tahun_ajaran

id_siswa

sakit

izin

alpha
```

---

# Sheet: catatan_wali

## Fungsi

Menyimpan catatan wali kelas.

## Kolom

```text
id_catatan

id_tahun_ajaran

id_siswa

catatan
```

---

# Sheet: kenaikan_kelas

## Fungsi

Menyimpan keputusan akhir semester.

## Kolom

```text
id_keputusan

id_tahun_ajaran

id_siswa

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

# Sheet: anggota_ekskul

## Fungsi

Relasi siswa dan ekskul.

## Kolom

```text
id_anggota

id_tahun_ajaran

id_siswa

id_ekskul
```

Karena siswa dapat mengikuti lebih dari satu ekskul.

---

# Sheet: nilai_ekskul

## Fungsi

Nilai ekskul.

## Kolom

```text
id_nilai_ekskul

id_anggota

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

# Sheet: anggota_kokurikuler

## Fungsi

Relasi siswa dan kokurikuler.

## Kolom

```text
id_anggota_kokurikuler

id_tahun_ajaran

id_siswa

id_kokurikuler
```

---

# Sheet: nilai_kokurikuler

## Fungsi

Nilai kokurikuler.

## Kolom

```text
id_nilai_kokurikuler

id_anggota_kokurikuler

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

# 5. FILE 03_ARSIP

Berisi data yang jarang diakses.

Tujuan:

- Mengurangi pembacaan spreadsheet aktif.
- Meningkatkan performa.

---

# Sheet: mutasi

## Kolom

```text
id_mutasi

id_siswa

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

# Sheet: alumni

## Kolom

```text
id_alumni

id_siswa

tahun_lulus

keterangan
```

---

# Sheet: backup_log

## Kolom

```text
id_backup

tanggal_backup

nama_file_backup

keterangan
```

---

# 6. STRUKTUR GOOGLE DRIVE

```text
E-RAPOR_SMP
│
├── Logo Sekolah
│
├── Logo Yayasan
│
├── TTD Kepala Sekolah
│
├── TTD Wali Kelas
│
├── Foto Siswa
│
└── Backup
```

---

# 7. PENAMAAN ID

Seluruh ID menggunakan format UUID.

Contoh:

```text
SCH-001
GRU-001
SIS-001
KLS-001
MAP-001
NIL-001
```

atau

```text
UUID v4
```

Direkomendasikan:

```text
UUID v4
```

untuk menghindari konflik data.

---

# 8. DATA YANG DICACHE DI MEMORY

Saat login sistem hanya memuat:

```text
tahun_ajaran
guru
user_role
kelas
mapel
pembelajaran
```

Data transaksi dimuat sesuai kebutuhan.

Tujuan:

- Mempercepat loading dashboard.
- Mengurangi quota Apps Script.

---

# 9. DATA YANG TIDAK DISIMPAN

PDF hasil cetak:

```text
Rapor
Leger
Buku Induk
Transkrip
```

Tidak disimpan permanen.

PDF akan:

```text
Generate
↓
Download
↓
Selesai
```

untuk menghemat ruang Google Drive.

---

# 10. CATATAN PENTING

1. Semua sheet dibuat otomatis melalui `Code.gs`.

2. Administrator tidak membuat sheet manual.

3. Nama sheet bersifat tetap.

4. Jangan mengubah nama kolom setelah sistem berjalan.

5. Seluruh relasi antar data menggunakan ID.

6. Histori siswa tidak boleh dihapus.

7. Histori tahun ajaran tidak boleh dihapus.

8. Arsip digunakan untuk menjaga performa sistem.

9. Struktur spreadsheet ini menjadi acuan seluruh proses pengembangan backend dan frontend.

10. Perubahan struktur wajib diperbarui pada:
   - analisis_kebutuhan.md
   - konfigurasi.md
   - erd_struktur_data.md
   - struktur_spreadsheet.md