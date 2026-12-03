# ENDPOINT APPS SCRIPT
# E-RAPOR SMP

## Versi Dokumen

| Item | Nilai |
|--------|--------|
| Nama Sistem | E-Rapor SMP |
| Backend | Google Apps Script |
| Tipe API | REST API |
| Format Data | JSON |
| Authentication | Session Token |
| Status | Draft Final |

---

# 1. STRUKTUR DASAR API

## Base URL

```text
https://script.google.com/macros/s/{DEPLOYMENT_ID}/exec
```

---

## Format Request

```json
{
  "action": "getStudents",
  "token": "xxxxxxx",
  "payload": {}
}
```

---

## Format Response Success

```json
{
  "success": true,
  "message": "Data berhasil diambil",
  "data": []
}
```

---

## Format Response Error

```json
{
  "success": false,
  "message": "Token tidak valid"
}
```

---

# 2. AUTHENTICATION

---

## Login

### POST

```text
?action=login
```

### Request

```json
{
  "username": "administrator",
  "password": "administrator"
}
```

### Response

```json
{
  "success": true,
  "token": "JWT_OR_GUID",
  "role": [
    "admin"
  ]
}
```

---

## Logout

### POST

```text
?action=logout
```

### Request

```json
{
  "token": "xxxx"
}
```

---

## Check Session

### GET

```text
?action=checkSession
```

### Response

```json
{
  "success": true,
  "user": {
    "id": "GRU001",
    "nama": "Ahmad Rahman"
  }
}
```

---

# 3. DASHBOARD

---

## Get Dashboard Admin

### GET

```text
?action=getDashboardAdmin
```

### Response

```json
{
  "jumlahSiswa": 218,
  "jumlahGuru": 18,
  "jumlahKelas": 9,
  "jumlahMapel": 12,
  "progressDraft": 37,
  "progressFinal": 63
}
```

---

## Get Dashboard Guru

### GET

```text
?action=getDashboardGuru
```

---

## Get Dashboard Kepala Sekolah

### GET

```text
?action=getDashboardKepsek
```

---

# 4. TAHUN AJARAN

---

## Get Tahun Ajaran

### GET

```text
?action=getTahunAjaran
```

---

## Tambah Tahun Ajaran

### POST

```text
?action=createTahunAjaran
```

---

## Set Semester Aktif

### POST

```text
?action=setSemesterAktif
```

### Request

```json
{
  "id_tahun_ajaran": "TA001"
}
```

---

## Salin Data Tahun Sebelumnya

### POST

```text
?action=copyPreviousYear
```

Hanya berlaku dari semester Genap tahun ajaran sebelumnya ke semester Ganjil tahun ajaran berikutnya. Menyalin penugasan periode dan membuat riwayat siswa baru dengan kelas kosong untuk dipetakan ulang. Nilai dan kegiatan kokurikuler tidak disalin.

### Request

```json
{
  "sourceId": "TA001",
  "targetId": "TA002"
}
```

---

## Salin Data Semester Sebelumnya

### POST

```text
?action=copyPreviousSemester
```

Hanya berlaku dari semester Ganjil ke Genap pada tahun ajaran yang sama. Menyalin penugasan periode dan pemetaan kelas siswa yang sama. Nilai dan kegiatan kokurikuler tidak disalin.

### Request

```json
{
  "sourceId": "TA001",
  "targetId": "TA002"
}
```

---

# 5. DATA GURU

---

## Get Guru

### GET

```text
?action=getTeachers
```

---

## Detail Guru

### GET

```text
?action=getTeacherDetail&id=GRU001
```

---

## Tambah Guru

### POST

```text
?action=createTeacher
```

---

## Update Guru

### POST

```text
?action=updateTeacher
```

---

## Hapus Guru

### POST

```text
?action=deleteTeacher
```

---

## Reset Password Guru

### POST

```text
?action=resetTeacherPassword
```

Password akan dikembalikan ke:

```text
@guruduta123
```

---

# 6. DATA SISWA

---

## Get Siswa

### GET

```text
?action=getStudents
```

Filter:

```text
kelas
tahun_ajaran
status
```

---

## Detail Siswa

### GET

```text
?action=getStudentDetail&id=SIS001
```

---

## Tambah Siswa

### POST

```text
?action=createStudent
```

---

## Update Siswa

### POST

```text
?action=updateStudent
```

---

## Upload Foto Siswa

### POST

```text
?action=uploadStudentPhoto
```

---

## Pindah Status Siswa

### POST

```text
?action=updateStudentStatus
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

# 7. DATA KELAS

---

## Get Kelas

### GET

```text
?action=getClasses
```

---

## Tambah Kelas

### POST

```text
?action=createClass
```

---

## Update Kelas

### POST

```text
?action=updateClass
```

---

## Hapus Kelas

### POST

```text
?action=deleteClass
```

---

# 8. WALI KELAS

---

## Get Mapping Wali

### GET

```text
?action=getHomeroomTeachers
```

---

## Set Wali Kelas

### POST

```text
?action=setHomeroomTeacher
```

---

## Riwayat Wali Kelas

### GET

```text
?action=getHomeroomHistory
```

---

# 9. MAPEL

---

## Get Mapel

### GET

```text
?action=getSubjects
```

---

## Tambah Mapel

### POST

```text
?action=createSubject
```

---

## Update Mapel

### POST

```text
?action=updateSubject
```

---

## Update Nomor Urut Rapor

### POST

```text
?action=updateSubjectOrder
```

---

## Update Singkatan Mapel

### POST

```text
?action=updateSubjectAlias
```

Contoh:

```text
Ilmu Pengetahuan Alam
↓
IPA
```

---

# 10. PEMBELAJARAN

---

## Mapping Guru dan Mapel

### GET

```text
?action=getTeachings
```

---

## Tambah Pembelajaran

### POST

```text
?action=createTeaching
```

---

## Update Pembelajaran

### POST

```text
?action=updateTeaching
```

---

# 11. TUJUAN PEMBELAJARAN

---

## Get TP

### GET

```text
?action=getTP
```

Filter:

```text
mapel
fase
tingkat
```

---

## Tambah TP

### POST

```text
?action=createTP
```

---

## Update TP

### POST

```text
?action=updateTP
```

---

## Hapus TP

### POST

```text
?action=deleteTP
```

---

# 12. NILAI AKADEMIK

---

## Ambil Daftar Nilai

### GET

```text
?action=getGrades
```

Filter:

```text
kelas
mapel
semester
```

---

## Simpan Nilai

### POST

```text
?action=saveGrade
```

Payload:

```json
{
  "id_siswa": "SIS001",
  "nilai": 88
}
```

---

## Simpan TP Tercapai

### POST

```text
?action=saveAchievementTP
```

---

## Simpan TP Belum Tercapai

### POST

```text
?action=saveUnfinishedTP
```

---

## Generate Deskripsi

### POST

```text
?action=generateDescription
```

---

## Simpan Deskripsi

### POST

```text
?action=saveDescription
```

---

## Finalisasi Nilai

### POST

```text
?action=finalizeGrade
```

---

## Kembalikan ke Draft

### POST

```text
?action=reopenGrade
```

Role:

```text
Admin Only
```

---

# 13. KEHADIRAN

---

## Get Kehadiran

### GET

```text
?action=getAttendance
```

---

## Simpan Kehadiran

### POST

```text
?action=saveAttendance
```

Payload:

```json
{
  "sakit": 2,
  "izin": 1,
  "alpha": 0
}
```

---

# 14. CATATAN WALI KELAS

---

## Get Catatan

### GET

```text
?action=getHomeroomNote
```

---

## Simpan Catatan

### POST

```text
?action=saveHomeroomNote
```

---

# 15. KENAIKAN KELAS

---

## Simpan Kenaikan Kelas

### POST

```text
?action=savePromotion
```

Pilihan:

```text
Naik Kelas
Tinggal Kelas
Lulus
Mutasi
```

---

## Proses Naik Kelas Massal

### POST

```text
?action=bulkPromotion
```

---

# 16. EKSTRAKURIKULER

---

## Get Ekskul

### GET

```text
?action=getExtracurriculars
```

---

## Tambah Ekskul

### POST

```text
?action=createExtracurricular
```

---

## Assign Siswa ke Ekskul

### POST

```text
?action=assignStudentExtracurricular
```

---

## Simpan Nilai Ekskul

### POST

```text
?action=saveExtracurricularGrade
```

Nilai:

```text
A
B
C
D
```

---

# 17. KOKURIKULER

---

## Get Tema

### GET

```text
?action=getThemes
```

---

## Tambah Tema

### POST

```text
?action=createTheme
```

---

## Get Kegiatan

### GET

```text
?action=getActivities
```

---

## Tambah Kegiatan

### POST

```text
?action=createActivity
```

---

## Simpan Nilai Kokurikuler

### POST

```text
?action=saveCoCurricularGrade
```

Predikat:

```text
SB
B
C
PB
```

---

# 18. MUTASI

---

## Mutasi Masuk

### POST

```text
?action=createMutationIn
```

---

## Mutasi Keluar

### POST

```text
?action=createMutationOut
```

---

## Riwayat Mutasi

### GET

```text
?action=getMutationHistory
```

---

# 19. ALUMNI

---

## Daftar Alumni

### GET

```text
?action=getAlumni
```

---

## Arsip Kelulusan

### POST

```text
?action=graduateStudents
```

---

# 20. CETAK RAPOR

---

## Preview Rapor

### GET

```text
?action=previewReport
```

---

## Generate PDF Rapor

### POST

```text
?action=generateReportPDF
```

Parameter:

```json
{
  "showNumber": true,
  "showPhoto": true,
  "signatureMode": "scan",
  "city": "Bandung",
  "date": "2027-06-20"
}
```

---

## Generate Leger

### POST

```text
?action=generateLedgerPDF
```

---

## Generate Buku Induk

### POST

```text
?action=generateStudentBookPDF
```

---

## Generate Transkrip

### POST

```text
?action=generateTranscriptPDF
```

---

# 21. PENGATURAN CETAK

---

## Update Tempat dan Titi Mangsa

### POST

```text
?action=updateReportSetting
```

---

## Upload Logo Sekolah

### POST

```text
?action=uploadSchoolLogo
```

---

## Upload TTD Kepala Sekolah

### POST

```text
?action=uploadPrincipalSignature
```

---

## Upload TTD Wali Kelas

### POST

```text
?action=uploadHomeroomSignature
```

---

# 22. BACKUP

---

## Backup Database

### POST

```text
?action=createBackup
```

---

## Riwayat Backup

### GET

```text
?action=getBackupHistory
```

---

# 23. UTILITIES

---

## Generate Username Guru

### POST

```text
?action=generateUsername
```

---

## Generate Nomor Dokumen Internal

### POST

```text
?action=generateDocumentNumber
```

Format:

```text
NPSN/KELAS/TAHUN/NIS
```

Contoh:

```text
20209382/VIII-B/2026/001
```

---

# 24. PRIORITAS IMPLEMENTASI

## FASE 1

```text
login
guru
siswa
kelas
mapel
```

---

## FASE 2

```text
pembelajaran
tp
nilai akademik
deskripsi
```

---

## FASE 3

```text
kehadiran
catatan wali
kenaikan kelas
```

---

## FASE 4

```text
ekskul
kokurikuler
```

---

## FASE 5

```text
rapor
leger
transkrip
buku induk
```

---

## FASE 6

```text
mutasi
alumni
backup
```