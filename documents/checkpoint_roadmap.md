# CHECKPOINT ROADMAP E-RAPOR SMPN 2 TALEGONG

> Dokumen ini adalah **ringkasan konteks** antar sesi pengembangan.
> Setiap checkpoint baru ditambahkan sebagai section di bawah (append).
> Tujuan: menjaga kesinambungan keputusan teknis & progres saat percakapan panjang / ganti sesi.

---

## Checkpoint #1 — Setelah File #5A (TP)

**Tanggal:** 2026-11-22
**Status Backend:** 5 milestone selesai (Fase 1–4 + 5A)

### 1. Progres Fase

| Fase | Modul | File | Status |
|------|-------|------|--------|
| 1 | Database Generator | Code.gs (setupDatabase) | ✅ LULUS |
| 2 | Auth & Session | Code.gs (login/logout/checkSession) | ✅ LULUS |
| 3A | Sekolah, Kepsek, Tahun Ajaran | Code.gs | ✅ LULUS |
| 3B | Guru, Kelas, Mapel | Code.gs | ✅ LULUS |
| 3C | Siswa | Code.gs | ✅ LULUS |
| 4 | Mapping Akademik (Teaching, Wali, Pembina) | Code.gs | ✅ LULUS |
| 5A | Tujuan Pembelajaran (TP) | Code.gs | ✅ LULUS |
| 5B | Nilai Akademik + Capaian TP + Deskripsi + Finalisasi | — | **⏳ BERIKUTNYA** |
| 6 | Wali Kelas: Kehadiran, Catatan, Kenaikan | — | ⬜ |
| 7 | Ekskul & Kokurikuler | — | ⬜ |
| 8 | Cetak: Rapor, Leger, Buku Induk, Transkrip | — | ⬜ |
| 9 | Mutasi, Alumni, Backup | — | ⬜ |
| 10 | Dashboard & Statistik | — | ⬜ |
| 11 | Optimasi & Testing | — | ⬜ |
| Frontend | HTML/CSS/JS (localhost → GitHub) | — | ⬜ |

### 2. Endpoint API Aktif (53 action)

**Auth (3):** `login`, `logout`, `checkSession`

**Sekolah/Kepsek/TA (10):** `getSchool`, `updateSchool`, `uploadSchoolLogo`, `uploadFoundationLogo`, `getPrincipal`, `getPrincipalHistory`, `createPrincipal`, `updatePrincipal`, `uploadPrincipalSignature`, `getAcademicYears`, `getActiveSemester`, `createAcademicYear`, `setActiveSemester`, `copyPreviousYear`

**Guru (7):** `getTeachers`, `getTeacherDetail`, `createTeacher`, `updateTeacher`, `deleteTeacher`, `resetTeacherPassword`, `generateUsername`

**Kelas (4):** `getClasses`, `createClass`, `updateClass`, `deleteClass`

**Mapel (6):** `getSubjects`, `createSubject`, `updateSubject`, `updateSubjectOrder`, `updateSubjectAlias`, `deleteSubject`

**Siswa (7):** `getStudents`, `getStudentDetail`, `createStudent`, `updateStudent`, `uploadStudentPhoto`, `updateStudentStatus`, `deleteStudent`

**Mapping (11):** `getTeachings`, `getMyTeachings`, `createTeaching`, `updateTeaching`, `deleteTeaching`, `getHomeroomTeachers`, `getMyHomeroomClass`, `setHomeroomTeacher`, `getHomeroomHistory`, `getEkskulCoaches`, `assignEkskulCoach`, `removeEkskulCoach`

**TP (6):** `getTP`, `getTPByTeaching`, `createTP`, `updateTP`, `deleteTP`, `bulkCreateTP`

### 3. Keputusan Teknis Final

| Topik | Keputusan |
|-------|-----------|
| Pola HTTP | **POST** untuk semua action, `Content-Type: text/plain`, body JSON, token di body |
| Auth | **CacheService** TTL 6 jam, token = UUID, hash password **SHA-256 + salt** |
| Password default guru | `@guruduta123` |
| Username | ASN → NIP; Non ASN → namadepan+belakang lowercase, suffix angka jika bentrok |
| Soft delete | `aktif=FALSE` (guru, siswa, kelas, mapel, TP, teaching) |
| Mapping wali | Auto-tutup mapping lama saat ganti (`tanggal_selesai` = hari ini) |
| Duplikat teaching | `(TA + mapel + kelas)` unik |
| Duplikat TP | `(mapel + fase + tingkat + kode_tp)` unik |
| TP scope guru | Guru mapel hanya CRUD TP untuk **mapel yang diampu** (lintas tingkat), bukan per kelas |
| Bulk create TP | 1 mapel + fase + tingkat, banyak item |
| Delete pembina ekskul | **Hard delete** (mapping murni, bukan histori) |
| Status siswa keluar | `Mutasi Keluar`/`Lulus`/`Keluar` → `aktif=FALSE` otomatis |
| Auto arsip | `Mutasi` → sheet `mutasi`; `Lulus` → sheet `alumni` |

### 4. Struktur Spreadsheet Aktual

**01_MASTER_DATA** (14 sheet):
`sekolah`, `kepala_sekolah`, `tahun_ajaran`, `guru`, `user_role`, `kelas`, `wali_kelas`, `siswa`, `riwayat_kelas`, `mapel`, `pembelajaran`, `ekstrakurikuler`, `kokurikuler`, **`pembina_ekskul`** (tambahan File #4)

**02_TRANSAKSI** (11 sheet):
`tujuan_pembelajaran`, `nilai_akademik`, `capaian_tp`, `deskripsi_rapor`, `kehadiran`, `catatan_wali`, `kenaikan_kelas`, `anggota_ekskul`, `nilai_ekskul`, `anggota_kokurikuler`, `nilai_kokurikuler`

**03_ARSIP** (3 sheet):
`mutasi`, `alumni`, `backup_log`

### 5. ID Referensi Test (untuk lanjut 5B)
ID_TA_AKTIF = TA-8609B27B (2026/2027 Ganjil)
ID_GURU_ADMIN = GRU-80383597 (administrator)
ID_GURU_AHMAD2 = GRU-50E1875B (ahmadrahman2) ← aktif
ID_GURU_DEDI = GRU-BA9E6DD5 (198501012010011002) ← aktif
ID_GURU_AHMAD_LAMA = GRU-6A58EFDB (ahmadrahman) ← NONAKTIF
ID_KELAS_7A = KLS-E2BC0DEC
ID_KELAS_8B = KLS-FC767A71
ID_MAPEL_MTK = MAP-312737A6
ID_MAPEL_IPA = MAP-EC7C9A59 (nonaktif)
ID_PEM_AHMAD_7A = PEM-F71816D8
ID_PEM_DEDI_8B = PEM-329BD656
ID_EKSKUL_PRAMUKA = EKS-TEST01
ID_TP_01_D7 = TP-1E95961F
ID_TP_02_D7 = TP-D927551B (nonaktif)
ID_TP_03_D7 = TP-6C901BEF
ID_TP_04_D7 = TP-1D0B417B
ID_TP_05_D7 = TP-4E4B827E
ID_TP_06_D7 = TP-04C237AA
ID_TP_01_D8 = TP-62FF0A92
ID_SISWA_AHMAD = SIS-288FBF93 (status: Mutasi Keluar, aktif=FALSE)
ID_SISWA_CITRA = SIS-4085E2FD (status: Lulus, aktif=FALSE)

text

### 6. Hutang Teknis & Catatan

1. **Guru `ahmadrahman` nonaktif** (test 3B). Pakai `ahmadrahman2` untuk test lanjutan.
2. **Siswa test (`SIS-288FBF93`, `SIS-4085E2FD`) sudah nonaktif** (Mutasi Keluar & Lulus). Untuk File #5B perlu siswa aktif — buat 2–3 siswa baru via `createStudent`.
3. **Riwayat Ahmad Fauzi `RIW-D7AB3EF6`** masih `id_kelas` kosong. Akan diisi di Fase 6 (Kenaikan Kelas) saat bulk assign.
4. **Mapel IPA nonaktif** — bisa di-reaktivasi via `updateSubject` kapan saja.
5. **Format response `_sanitizeRow`** diterapkan di guru/kelas/mapel/siswa. Endpoint 3A (sekolah, kepsek, TA) belum — format response masih mentah (tanggal ISO, boolean). Akan dirapikan saat refactor atau saat dibutuhkan frontend.
6. **Cache session vs role update** — kalau role guru berubah (mis. jadi wali kelas), user perlu **login ulang** agar session cache ter-refresh.
7. **`getMyHomeroomClass` ditolak** untuk user yang baru di-assign role wali via `setHomeroomTeacher` **di sesi yang sama**. Bukan bug — login ulang menyelesaikan.

### 7. Aturan Main Lanjutan

- **1 respons = 1 file**, tidak lanjut sebelum **LULUS** verifikasi.
- **Backend dulu, frontend kemudian**.
- `Code.gs` di-upload **manual** via script.google.com (tidak lewat GitHub).
- Frontend: localhost dulu → push GitHub.
- Path relatif HTML: **`./`** (forward slash).
- `.htaccess` hanya untuk localhost, diabaikan GAS.
- **Alert frontend wajib modal custom** (bukan `alert()`/`confirm()`).
- **JS/CSS global**: `app.js` + `style.css` (dipakai semua halaman).
- Setiap file backend baru **menimpa `doPost`** dengan router lengkap (pola konsisten).
- Deployment: **Execute as: Me**, **Who has access: Anyone**.
- Test via **PowerShell `Invoke-RestMethod`** dengan `Content-Type: text/plain;charset=utf-8`, `-MaximumRedirection 10`.

### 8. File Berikutnya

**File #5B** — Nilai Akademik:
- `saveGrade` (nilai 0-100)
- `saveAchievementTP` / `saveUnfinishedTP` (checklist capaian, mutually exclusive)
- `generateDescription` (auto-susun kalimat dari TP tercapai/belum)
- `saveDescription` (edit manual hasil generate)
- `getGrades` (filter kelas + mapel + semester)
- `finalizeGrade` (Draft → Final)
- `reopenGrade` (Final → Draft, **admin only**)

===== KONTEN CHECKPOINT #2 =====

## Checkpoint #2 — Setelah File #5B (Nilai Akademik)

**Tanggal:** 2026-11-22
**Status Backend:** 6 milestone selesai (Fase 1–5 lengkap: Master, Auth, Mapping, TP, Nilai)

### 1. Progres Fase (Update)

| Fase | Modul | File | Status |
|------|-------|------|--------|
| 1 | Database Generator | Code.gs | ✅ LULUS |
| 2 | Auth & Session | Code.gs | ✅ LULUS |
| 3A | Sekolah, Kepsek, Tahun Ajaran | Code.gs | ✅ LULUS |
| 3B | Guru, Kelas, Mapel | Code.gs | ✅ LULUS |
| 3C | Siswa | Code.gs | ✅ LULUS |
| 4 | Mapping Akademik | Code.gs | ✅ LULUS |
| 5A | Tujuan Pembelajaran (TP) | Code.gs | ✅ LULUS |
| 5B | Nilai Akademik + Capaian TP + Deskripsi + Finalisasi | Code.gs | ✅ LULUS |
| **6** | **Wali Kelas: Kehadiran, Catatan Wali, Kenaikan Kelas** | **—** | **⏳ BERIKUTNYA** |
| 7 | Ekskul & Kokurikuler | — | ⬜ |
| 8 | Cetak: Rapor, Leger, Buku Induk, Transkrip | — | ⬜ |
| 9 | Mutasi, Alumni, Backup | — | ⬜ |
| 10 | Dashboard & Statistik | — | ⬜ |
| 11 | Optimasi & Testing | — | ⬜ |
| Frontend | HTML/CSS/JS (localhost → GitHub) | — | ⬜ |

### 2. Endpoint API Baru di File #5B (9 action)

| Action | Role | Keterangan |
|--------|------|-----------|
| `getGrades` | auth (guru pengampu/admin) | Gabungan: siswa aktif + nilai + capaian TP + deskripsi + TP list |
| `saveGrade` | guru pengampu/admin | BULK array siswa, integer 0-100, hanya bisa saat Draft |
| `saveAchievementTP` | guru pengampu/admin | Alias `saveCapaianTP` (format `tercapai[]` + `belum_tercapai[]`) |
| `saveUnfinishedTP` | guru pengampu/admin | Alias `saveCapaianTP` |
| `saveCapaianTP` | guru pengampu/admin | Format `items[{id_tp, kategori}]` atau `tercapai`+`belum_tercapai`. Hard delete capaian lama, TP ganda ditolak |
| `generateDescription` | guru pengampu/admin | Generate kalimat dari TP tercapai/belum. Tidak langsung simpan |
| `saveDescription` | guru pengampu/admin | Simpan/edit manual. Ditolak jika Final |
| `finalizeGrade` | guru pengampu/admin | Finalisasi SELURUH kelas (atomik). Gagal jika ada siswa belum lengkap |
| `reopenGrade` | **ADMIN ONLY** | Final → Draft. Nilai TETAP ADA |

**Total endpoint aktif sekarang: 62 action** (3 auth + 14 sekolah/kepsek/TA + 7 guru + 4 kelas + 6 mapel + 7 siswa + 12 mapping + 6 TP + 9 nilai)

### 3. Keputusan Teknis Final di File #5B

| Topik | Keputusan |
|-------|-----------|
| Format nilai | **Integer 0–100** (validasi ketat, `Math.round` untuk desimal) |
| `saveGrade` | **Bulk** (array `items: [{id_siswa, nilai}]`) |
| Siswa dalam daftar nilai | Yang punya `riwayat_kelas` aktif di TA + kelas tersebut |
| Capaian TP | Hard delete saat save ulang (state, bukan histori). **1 TP = 1 kategori** (Tercapai XOR Belum_Tercapai) |
| Generator deskripsi | Template kalimat tetap (`NILAI_CFG.TEMPLATE_*`), guru bisa edit manual |
| Finalisasi | Atomik per kelas — semua siswa harus punya nilai + minimal 1 capaian TP |
| Reopen | Nilai TETAP ADA, hanya `status` berubah ke Draft |
| Edit nilai/deskripsi/capaian saat Final | Ditolak, harus `reopenGrade` dulu (admin) |
| Scope guru mapel | `_ensureCanManageNilai` cek `pembelajaran.id_guru === session.id_guru` |

### 4. Template Deskripsi (bisa diubah di `NILAI_CFG`)
TEMPLATE_HEADER = 'Peserta didik '
TEMPLATE_TERCAPAI = 'mampu '
TEMPLATE_BELUM = 'Perlu meningkatkan kemampuan '
TEMPLATE_JOINER = ', serta '
TEMPLATE_END = '.'

text

Contoh output: `"Peserta didik mampu Memahami konsep bilangan bulat, operasi, dan penerapannya."`

### 5. ID Referensi Test Tambahan (dari File #5B)
ID_TA_AKTIF = TA-8609B27B
ID_PEM_AHMAD_7A = PEM-F71816D8 (MTK 7A, Ahmad2)
ID_PEM_DEDI_8B = PEM-329BD656 (MTK 8B, Dedi)

Siswa baru (aktif di 7A):
ID_SISWA_SITI = SIS-65EBD5CC (NIS 2024101)
ID_SISWA_BUDI = SIS-14A19F84 (NIS 2024102)
ID_SISWA_CITRA_L = SIS-A5D0A264 (NIS 2024103)

Siswa lama (nonaktif):
ID_SISWA_AHMAD_FAUZI = SIS-288FBF93 (Mutasi Keluar)
ID_SISWA_CITRA_DEWI = SIS-4085E2FD (Lulus)

Nilai MTK 7A:
ID_NILAI_SITI = NIL-67025CA6 (nilai 87, Draft setelah reopen)
ID_NILAI_BUDI = NIL-2B7A29E3 (nilai 78, Draft)
ID_NILAI_CITRA_L = NIL-F44DFF51 (nilai 92, Draft)

TP MTK D7:
ID_TP_01_D7 = TP-1E95961F (aktif)
ID_TP_02_D7 = TP-D927551B (NONAKTIF, test 5A)
ID_TP_03_D7 = TP-6C901BEF (aktif)
ID_TP_04_D7 = TP-1D0B417B (aktif)
ID_TP_05_D7 = TP-4E4B827E (aktif)
ID_TP_06_D7 = TP-04C237AA (aktif)

text

### 6. Hutang Teknis (Update)

1. **Guru `ahmadrahman` nonaktif** — pakai `ahmadrahman2`.
2. **Siswa test lama nonaktif** — pakai 3 siswa baru (Siti, Budi, Citra L).
3. **Status nilai saat ini:** Draft (setelah reopen test 17-18). Untuk File #6 bisa langsung pakai, atau finalisasi dulu via `finalizeGrade`.
4. **Riwayat Ahmad Fauzi `RIW-D7AB3EF6`** masih `id_kelas` kosong — akan diisi di Fase 6.
5. **Mapel IPA nonaktif** — bisa di-reaktivasi kapan saja.
6. **Format response `_sanitizeRow`** — berlaku di guru/kelas/mapel/siswa. Endpoint 3A (sekolah, kepsek, TA) belum. Endpoint 5B sudah konsisten (integer, string tanggal).
7. **Cache session vs role update** — login ulang setelah role berubah.
8. **`saveGrade` mencampur success + errors** — return `success:true` meski ada item gagal, detail di `data.errors`. Frontend harus cek `total_errors > 0`.
9. **`finalizeGrade` atomik** — kalau 1 siswa belum lengkap, semua gagal. Ini disengaja untuk konsistensi. Kalau nanti perlu partial, tambah parameter `partial: true`.
10. **`getGrades` N+1 query** — baca `capaian_tp` & `deskripsi_rapor` full sheet per request. Untuk ≤ 200 siswa masih OK. Optimasi nanti di Fase 11.

### 7. File Berikutnya: File #6 — Wali Kelas

**Cakupan:**
- `getAttendance` / `saveAttendance` (Sakit, Izin, Alpha)
- `getHomeroomNote` / `saveHomeroomNote` (catatan wali kelas teks bebas)
- `getMonitoringGrades` (wali kelas lihat semua nilai siswa di kelasnya — read only)
- `savePromotion` (per siswa: Naik / Tinggal / Lulus / Mutasi)
- `bulkPromotion` (massal 1 kelas)
- `getPromotionHistory`
- `updateRiwayatKelas` (assign `id_kelas` ke `riwayat_kelas` — untuk memperbaiki data lama)

## Checkpoint #2 — Setelah File #6 (Wali Kelas)

**Tanggal:** 2026-11-23
**Status Backend:** 7 milestone selesai (Fase 1–6 lengkap)

### 1. Progres Fase

| Fase | Modul | File | Status |
|------|-------|------|--------|
| 1 | Database Generator | Code.gs | ✅ LULUS |
| 2 | Auth & Session | Code.gs | ✅ LULUS |
| 3A | Sekolah, Kepsek, Tahun Ajaran | Code.gs | ✅ LULUS |
| 3B | Guru, Kelas, Mapel | Code.gs | ✅ LULUS |
| 3C | Siswa | Code.gs | ✅ LULUS |
| 4 | Mapping Akademik | Code.gs | ✅ LULUS |
| 5A | Tujuan Pembelajaran (TP) | Code.gs | ✅ LULUS |
| 5B | Nilai Akademik + Capaian TP | Code.gs | ✅ LULUS |
| 6 | Wali Kelas (Kehadiran, Catatan, Kenaikan, Monitoring) | Code.gs | ✅ LULUS |
| **7** | **Ekstrakurikuler & Kokurikuler** | **—** | **⏳ BERIKUTNYA** |
| 8 | Cetak: Rapor, Leger, Buku Induk, Transkrip | — | ⬜ |
| 9 | Mutasi, Alumni, Backup | — | ⬜ |
| 10 | Dashboard & Statistik | — | ⬜ |
| 11 | Optimasi & Testing | — | ⬜ |
| Frontend | HTML/CSS/JS | — | ⬜ |

### 2. Endpoint API Baru di File #6 (9 action)

| Action | Role | Keterangan |
|--------|------|-----------|
| `getAttendance` | wali kelas/admin | Per kelas + TA |
| `saveAttendance` | wali kelas/admin | Bulk per kelas |
| `getHomeroomNote` | wali kelas/admin | Per kelas |
| `saveHomeroomNote` | wali kelas/admin | Per siswa (teks bebas) |
| `getMonitoringGrades` | wali kelas/admin | Lintas mapel 1 kelas (read only, + capaian TP + deskripsi) |
| `savePromotion` | wali kelas/admin | Per siswa, catat keputusan |
| `bulkPromotion` | wali kelas/admin | Massal 1 kelas, **HANYA catat keputusan** |
| `getPromotionHistory` | auth | Filter TA/kelas |
| `updateRiwayatKelas` | **admin only** | Perbaiki/assign id_kelas di riwayat |

**Total endpoint aktif: 71 action**

### 3. Keputusan Teknis File #6

| Topik | Keputusan |
|-------|-----------|
| saveAttendance | Bulk per kelas |
| savePromotion/bulkPromotion | **HANYA catat keputusan di `kenaikan_kelas`**. TIDAK buat riwayat baru. Assign kelas baru = manual (admin) via `updateRiwayatKelas` |
| Tinggal Kelas | Tidak otomatis di kelas sama — assign manual juga |
| getMonitoringGrades | Angka + capaian TP + deskripsi (full) |
| updateRiwayatKelas | Admin only |
| Scope wali kelas | Cek `wali_kelas` (TA aktif, kelas sesuai, `tanggal_selesai` kosong) |

### 4. Alur Kenaikan Kelas (untuk Fase berikutnya)

1. Wali kelas: `bulkPromotion` → catat Naik/Tinggal/Lulus/Mutasi di `kenaikan_kelas`
2. Admin: `createAcademicYear` + `setActiveSemester` (TA baru)
3. Admin: `copyPreviousYear` (opsional — salin pembelajaran, wali, mapel, dll)
4. Admin: assign `riwayat_kelas` baru via `updateRiwayatKelas` per siswa
   - Atau nanti action baru `bulkAssignKelas` di File #9 (kalau perlu)

### 5. ID Referensi Test (Update)
ID_TA_AKTIF = TA-8609B27B
ID_KELAS_7A = KLS-E2BC0DEC
ID_KELAS_8B = KLS-FC767A71
ID_MAPEL_MTK = MAP-312737A6
ID_MAPEL_IPA = MAP-EC7C9A59 (nonaktif)
ID_PEM_AHMAD_7A = PEM-F71816D8 (MTK 7A, Ahmad2)
ID_PEM_DEDI_8B = PEM-329BD656 (MTK 8B, Dedi)
ID_EKSKUL_PRAMUKA = EKS-TEST01

Guru:
ID_GURU_ADMIN = GRU-80383597
ID_GURU_AHMAD2 = GRU-50E1875B (aktif)
ID_GURU_DEDI = GRU-BA9E6DD5 (wali 7A, aktif)

Siswa di 7A:
ID_SISWA_AHMAD_FAUZI = SIS-288FBF93 (riwayat id_kelas sudah diperbaiki File #6)
ID_SISWA_SITI = SIS-65EBD5CC
ID_SISWA_BUDI = SIS-14A19F84
ID_SISWA_CITRA_L = SIS-A5D0A264

Nilai MTK 7A:
ID_NILAI_AHMAD = null (belum diinput)
ID_NILAI_SITI = NIL-67025CA6 (87, Draft)
ID_NILAI_BUDI = NIL-2B7A29E3 (78, Draft)
ID_NILAI_CITRA_L = NIL-F44DFF51 (92, Draft)

TP MTK D7:
ID_TP_01_D7 = TP-1E95961F (aktif)
ID_TP_02_D7 = TP-D927551B (NONAKTIF)
ID_TP_03_D7 = TP-6C901BEF (aktif)
ID_TP_04_D7 = TP-1D0B417B (aktif)
ID_TP_05_D7 = TP-4E4B827E (aktif)
ID_TP_06_D7 = TP-04C237AA (aktif)

Kehadiran TA-8609B27B:
KHD-6B87349B = Ahmad Fauzi (sakit=1)
KHD-86995911 = Siti (izin=2, alpha=1)
KHD-C165B998 = Budi (0,0,0)
KHD-1BFE309F = Citra L (0,0,0)

Catatan wali TA-8609B27B:
CTW-35AFCFF7 = Ahmad Fauzi
CTW-06AD5184 = Siti

Kenaikan kelas TA-8609B27B (hasil test):
KNK-263335E9 = Ahmad Fauzi → Naik Kelas
KNK-28578BBF = Siti → Naik Kelas
KNK-68A6001F = Budi → Tinggal Kelas
KNK-E8C02B95 = Citra L → Tinggal Kelas

text

### 6. Hutang Teknis (Update)

1. **Siswa Citra Dewi `SIS-4085E2FD`** masih punya `riwayat_kelas` `RIW-EFE7495E` dengan `id_kelas` kosong. Status Lulus, jadi tidak urgent. Bisa diperbaiki via `updateRiwayatKelas` atau abaikan.
2. **Ahmad Fauzi `SIS-288FBF93`** status `Mutasi Keluar` (aktif=FALSE) tapi punya riwayat kelas 7A aktif dan tercatat kehadiran/catatan/kenaikan. Data historis tetap valid.
3. **Keputusan `kenaikan_kelas` hasil test** — ini data test. Sebelum produksi, admin bisa hapus/ubah via `savePromotion` ulang atau edit manual sheet.
4. **Format response `_sanitizeRow`** — konsisten di guru/kelas/mapel/siswa. Endpoint 3A (sekolah, kepsek, TA) masih mentah (tanggal ISO). Akan dirapikan saat refactor.
5. **PowerShell `ConvertTo-Json -Depth 3`** tidak bisa render nested array of objects — tampil `@{...}`. Bukan bug API, hanya limit PowerShell. Frontend JS aman.

### 7. File Berikutnya: File #7 — Ekskul & Kokurikuler

**Cakupan:**
- **Ekskul:**
  - `getExtracurriculars` (master ekskul)
  - `createExtracurricular` / `updateExtracurricular` / `deleteExtracurricular`
  - `assignStudentExtracurricular` (siswa → ekskul, per TA)
  - `getStudentExtracurriculars` (siswa ikut ekskul apa saja)
  - `saveExtracurricularGrade` (A/B/C/D + deskripsi)
  - `getExtracurricularGrades` (filter kelas/TA/ekskul)

- **Kokurikuler:**
  - `getThemes` (tema kokurikuler)
  - `createTheme` / `updateTheme` / `deleteTheme`
  - `getActivities` (kegiatan per tema)
  - `createActivity` / `updateActivity` / `deleteActivity`
  - `assignStudentCoCurricular` (siswa → kegiatan)
  - `saveCoCurricularGrade` (SB/B/C/PB + deskripsi)
  - `getCoCurricularGrades` (filter kelas/TA/kegiatan)

============= akhir konten checkpoint 2 ===========

## Checkpoint #3 — Setelah File #7 (Ekskul & Kokurikuler)

**Tanggal:** 2026-11-23
**Status Backend:** 8 milestone selesai (Fase 1–7 lengkap)

### 1. Progres Fase

| Fase | Modul | Status |
|------|-------|--------|
| 1 | Database Generator | ✅ LULUS |
| 2 | Auth & Session | ✅ LULUS |
| 3A | Sekolah, Kepsek, Tahun Ajaran | ✅ LULUS |
| 3B | Guru, Kelas, Mapel | ✅ LULUS |
| 3C | Siswa | ✅ LULUS |
| 4 | Mapping Akademik | ✅ LULUS |
| 5A | Tujuan Pembelajaran (TP) | ✅ LULUS |
| 5B | Nilai Akademik | ✅ LULUS |
| 6 | Wali Kelas | ✅ LULUS |
| 7 | Ekskul & Kokurikuler | ✅ LULUS |
| **8** | **Cetak: Rapor, Leger, Buku Induk, Transkrip** | **⏳ BERIKUTNYA** |
| 9 | Mutasi, Alumni, Backup | ⬜ |
| 10 | Dashboard & Statistik | ⬜ |
| 11 | Optimasi, Refactor Code.gs (hapus doPost duplikat), Testing | ⬜ |
| Frontend | HTML/CSS/JS | ⬜ |

### 2. Endpoint Baru File #7 (24 action)

**Ekskul (8):** getExtracurriculars, createExtracurricular, updateExtracurricular, deleteExtracurricular, assignStudentExtracurricular, getStudentExtracurriculars, saveExtracurricularGrade, getExtracurricularGrades

**Kokurikuler (14):** getThemes, createTheme, updateTheme, deleteTheme, getActivities, createActivity, updateActivity, deleteActivity, getKoordinatorKokurikuler, assignKoordinatorKokurikuler, removeKoordinatorKokurikuler, assignStudentCoCurricular, saveCoCurricularGrade, getCoCurricularGrades

**Plus sheet baru:** `koordinator_kokurikuler` di 01_MASTER_DATA (via `addKoordinatorKokurikulerSheet()`)

**Total endpoint aktif: 95 action**

### 3. Keputusan Teknis File #7

| Topik | Keputusan |
|-------|-----------|
| Master ekskul | Cukup id_ekskul, nama_ekskul, aktif |
| Siswa ikut ekskul | Tidak dibatasi (bisa banyak) |
| saveExtracurricularGrade | Bulk per ekskul/kelas. **Auto-assign** ke anggota_ekskul kalau belum terdaftar |
| Tema kokurikuler | Lintas TA (global). Disimpan implisit di kolom `tema` sheet kokurikuler |
| createTheme/deleteTheme | Update banyak baris kokurikuler sekaligus (ganti nama / nonaktifkan) |
| Koordinator kokurikuler | Sheet baru per TA. Bisa beda per TA |
| Otorisasi pembina ekskul | `pembina_ekskul` per (TA, guru, ekskul) |
| Otorisasi koordinator | `koordinator_kokurikuler` per (TA, guru) — global per TA |
| Auto-assign di save grade | Ya, kalau siswa belum anggota → otomatis tambahkan |
| Ekskul dengan pilihan nilai | A/B/C/D |
| Kokurikuler dengan pilihan predikat | SB/B/C/PB |

### 4. Data Test Saat Ini (untuk File #8)
Ekskul:
EKS-TEST01 = Pramuka
EKS-C517AC97 = Paskibra

Pembina ekskul:
PBE-D062CBE0 = Dedi → Pramuka (TA-8609B27B)

Anggota ekskul:
AGE-21F505D4 = Siti → Pramuka
AGE-BB9C486C = Budi → Pramuka
AGE-37BC8967 = Citra L → Pramuka

Nilai ekskul:
Siti = A "Sangat aktif dan memimpin barisan"
Budi = B "Aktif mengikuti latihan"
Citra L = C "Cukup aktif"

Kokurikuler:
KOK-97371BCD = "Proyek P5" (tema Gaya Hidup Berkelanjutan)
KOK-7CD42A17 = "Daur Ulang Sampah" (tema Gaya Hidup Berkelanjutan)

Koordinator:
KOR-2033693E = Dedi (TA-8609B27B)

Anggota kokurikuler (Daur Ulang Sampah):
AKK-8AA105BD = Siti
AKK-9EE40402 = Budi
AKK-41DC5EC9 = Citra L

Nilai kokurikuler:
Siti = SB "Sangat baik dalam memilah sampah"
Budi = B "Baik dalam berpartisipasi"
Citra L = C "Cukup baik"

Ringkasan data 7A (untuk cetak rapor):
Siswa: Ahmad Fauzi, Siti Aminah, Budi Santoso, Citra Lestari
Nilai MTK: Ahmad=-, Siti=87, Budi=78, Citra=92 (Draft)
Kehadiran: Ahmad(sakit=1), Siti(izin=2,alpha=1), Budi(0,0,0), Citra(0,0,0)
Catatan wali: Ahmad="Siti menunjukkan prestasi...", Siti="Siti menunjukkan..."
Kenaikan kelas: Ahmad=Naik, Siti=Naik, Budi=Tinggal, Citra=Tinggal

text

### 5. Hutang Teknis

1. **doPost duplikat 8×** — akan dibersihkan di Fase 11 (refactor Code.gs final). Sekarang masih "last definition wins".
2. **Data test sebelumnya** bercampur (Ahmad Fauzi masih berstatus Mutasi Keluar tapi punya nilai/kehadiran/ekskul di 7A). Tidak masalah untuk demo — data histori tetap valid.
3. **Catatan wali Ahmad Fauzi** masih berbunyi "Siti..." karena kesalahan skrip test. Tidak blocking.
4. **Format response `_sanitizeRow`** — berlaku di guru/kelas/mapel/siswa/ekskul/kokurikuler. Endpoint 3A (sekolah, kepsek, TA) belum. Akan dirapikan di refactor final.
5. **`getThemes` tidak punya tabel tema** — cukup agregasi dari kolom `tema` di sheet kokurikuler. Kalau nanti butuh metadata tema (deskripsi, fase), perlu sheet baru.

### 6. File Berikutnya: File #8 — Cetak Dokumen

**Cakupan:**
- `previewReport` — data lengkap rapor 1 siswa (semua mapel, ekskul, kokurikuler, kehadiran, catatan, kenaikan)
- `generateReportPDF` — generate PDF rapor 1 siswa
- `generateAllReportsPDF` — generate semua siswa di 1 kelas (zip atau 1 PDF gabungan?)
- `generateLedgerPDF` — leger (tabel nilai semua mapel 1 kelas)
- `generateStudentBookPDF` — buku induk (histori lengkap siswa)
- `generateTranscriptPDF` — transkrip nilai semua semester
- `updateReportSetting` — tempat, tanggal, opsi tampil nomor/foto/TTD
- `getReportSetting`

**Keputusan yang perlu dikonfirmasi sebelum File #8:**
1. Template PDF: HTML → `HtmlService` → `getBlob()` PDF, atau pakai Google Docs template + `DocumentApp`?
2. Generate semua rapor 1 kelas: 1 PDF gabungan (banyak halaman) atau ZIP berisi banyak PDF?
3. PDF disimpan permanen di Drive atau hanya di-return sebagai base64 (browser download langsung)?
4. Opsi TTD (scan/basah): kalau "scan" → pakai `ttd_url` dari Drive; kalau "basah" → kosongkan area TTD. Benar?
5. Tempat & tanggal: 1 setting global per TA, atau per rapor bisa beda?

===== AKHIR KONTEN CHECKPOINT #3 =====

===== KONTEN CHECKPOINT #4 =====

## Checkpoint #4 — Setelah File #8 (Cetak Dokumen)

**Tanggal:** 2026-11-23
**Status Backend:** 9 milestone selesai (Fase 1–8 lengkap)

### 1. Progres Fase

| Fase | Modul | Status |
|------|-------|--------|
| 1 | Database Generator | ✅ LULUS |
| 2 | Auth & Session | ✅ LULUS |
| 3A | Sekolah, Kepsek, Tahun Ajaran | ✅ LULUS |
| 3B | Guru, Kelas, Mapel | ✅ LULUS |
| 3C | Siswa | ✅ LULUS |
| 4 | Mapping Akademik | ✅ LULUS |
| 5A | Tujuan Pembelajaran | ✅ LULUS |
| 5B | Nilai Akademik | ✅ LULUS |
| 6 | Wali Kelas | ✅ LULUS |
| 7 | Ekskul & Kokurikuler | ✅ LULUS |
| 8 | Cetak Dokumen | ✅ LULUS |
| **9** | **Mutasi, Alumni, Backup** | **⏳ BERIKUTNYA** |
| 10 | Dashboard & Statistik | ⬜ |
| 11 | Optimasi + Refactor Code.gs + Testing | ⬜ |
| Frontend | HTML/CSS/JS | ⬜ |

### 2. Endpoint Baru File #8 (8 action)

**Setting & Preview (3):** getReportSetting, updateReportSetting, previewReport

**PDF (5):** generateReportPDF, generateAllReportsPDF, generateLedgerPDF, generateStudentBookPDF, generateTranscriptPDF

**Plus sheet baru:** `report_setting` di 01_MASTER_DATA (via `addReportSettingSheet()`)

**Total endpoint aktif: 103 action**

### 3. Keputusan Teknis File #8

| Topik | Keputusan |
|-------|-----------|
| Metode PDF | HTML → `Utilities.newBlob(html, 'text/html').getAs('application/pdf')` → base64 |
| PDF disimpan? | **Tidak** — return base64, browser download langsung (sesuai analisis_kebutuhan.md poin 5) |
| generateAllReports | 1 PDF gabungan (multi-page via `page-break`) |
| TTD scan | Pakai `ttd_url` dari Drive |
| TTD basah | Kosongkan area TTD (div kosong 60px) |
| Setting tempat/tanggal | Global per TA di sheet `report_setting` |
| Format tanggal | Indonesia (`_formatTanggalIndo`): "20 Desember 2026" |
| Password di response | **Dihapus** dari `wali_kelas` sebelum HTML render |
| CSS | `_commonCss()` — A4, Times New Roman, 12px |
| Escape HTML | `_esc()` untuk semua teks dinamis |

### 4. Data Test Saat Ini
Report setting TA-8609B27B:

id_setting = SET-EF38F478

tempat = "Talegong"

tanggal = "2026-12-20"

show_number = true, show_photo = true, signature_mode = "scan"

PDF test files di C:\xampp\htdocs\erapor\test-output:

Rapor_Siti.pdf (62KB)

Rapor_Budi.pdf (70KB, mode basah)

Rapor_Kelas_7A.pdf (97KB, 4 halaman)

Leger_7A.pdf (46KB)

BukuInduk_Siti.pdf (52KB)

Transkrip_Siti.pdf (43KB)

text

### 5. Hutang Teknis

1. **`doPost` duplikat** — sudah **10 versi** di Code.gs (Fase 11 akan dibersihkan jadi 1 final).
2. **File #8 Bagian B**: `handleGenerateReportPDF` hapus `password` dari `wali_kelas`. Tapi `_buildReportData` di Bagian A masih expose password — ini sudah diperbaiki di Bagian B (`delete data.wali_kelas.password`).
3. **`_buildReportData`** dipakai oleh `previewReport` (masih expose password di response JSON). Kalau dipakai frontend preview, harus hati-hati atau tambahkan sanitize.
4. **Format response endpoint 3A** (sekolah, kepsek, TA) masih mentah. Akan dirapikan di refactor Fase 11.
5. **PDF tidak disimpan di Drive** — kalau nanti butuh "cetak ulang tanpa generate", harus generate ulang.

### 6. File Berikutnya: File #9 — Mutasi, Alumni, Backup

**Cakupan:**
- `createMutationIn` — mutasi masuk
- `createMutationOut` — mutasi keluar
- `getMutationHistory` — histori mutasi
- `getAlumni` — daftar alumni
- `graduateStudents` — arsip kelulusan massal
- `createBackup` — backup spreadsheet manual
- `getBackupHistory` — histori backup

**Keputusan yang perlu dikonfirmasi sebelum File #9:**
1. `createMutationIn` — input data siswa baru + riwayat mutasi sekaligus, atau terpisah (createStudent dulu, baru mutasi)?
2. `createMutationOut` — apakah otomatis set `status_siswa=Mutasi Keluar` + `aktif=FALSE` di sheet siswa?
3. `graduateStudents` — massal 1 kelas atau per siswa?
4. `createBackup` — copy seluruh spreadsheet ke folder Backup, atau export CSV/JSON?
5. Backup otomatis atau hanya manual (tombol)?

===== AKHIR KONTEN CHECKPOINT #4 =====

===== KONTEN CHECKPOINT #5 =====

## Checkpoint #5 — Setelah File #10 (Dashboard & Statistik)

**Tanggal:** 2026-11-24
**Status Backend:** ✅ SELURUH FASE 1–10 SELESAI. Backend fungsional lengkap, siap frontend.

### 1. Progres Fase

| Fase | Modul | Status |
|------|-------|--------|
| 1 | Database Generator | ✅ LULUS |
| 2 | Auth & Session | ✅ LULUS |
| 3A | Sekolah, Kepsek, Tahun Ajaran | ✅ LULUS |
| 3B | Guru, Kelas, Mapel | ✅ LULUS |
| 3C | Siswa | ✅ LULUS |
| 4 | Mapping Akademik | ✅ LULUS |
| 5A | Tujuan Pembelajaran | ✅ LULUS |
| 5B | Nilai Akademik | ✅ LULUS |
| 6 | Wali Kelas | ✅ LULUS |
| 7 | Ekskul & Kokurikuler | ✅ LULUS |
| 8 | Cetak Dokumen | ✅ LULUS |
| 9 | Mutasi, Alumni, Backup | ✅ LULUS |
| 10 | Dashboard & Statistik | ✅ LULUS |
| **11** | **Refactor final + Optimasi + Testing UAT** | **⏳ BERIKUTNYA** |
| Frontend | HTML/CSS/JS (`app.js`, `style.css`, `index.html`) | ⬜ |

### 2. Endpoint Baru File #10 (7 action)

- `getDashboardAdmin` (admin)
- `getDashboardGuru` (guru_mapel)
- `getDashboardWaliKelas` (wali_kelas)
- `getDashboardKepsek` (kepala_sekolah)
- `getStatistikNilai` (auth)
- `getProgressPenilaian` (auth)
- `getAuditData` (admin)

**Total endpoint aktif: 117 action** di seluruh fase.

### 3. Keputusan Teknis File #10

| Topik | Keputusan |
|-------|-----------|
| Dashboard Admin | Statistik global + progress Draft/Final + siswa per kelas + alumni/mutasi counts |
| Dashboard Guru | Per kelas yang diampu, progress per pembelajaran |
| Dashboard Wali Kelas | Per kelas, progress per mapel + jumlah mapel final |
| Dashboard Kepsek | Read only, agregat per mapel lintas kelas |
| Statistik Nilai | Rata-rata, min, max, distribusi per 10 |
| Progress Penilaian | Matriks kelas × mapel |
| Audit Data | Cek wali, kehadiran, catatan, nilai, TP, serta deskripsi rapor/ekskul/kokurikuler yang kosong; seluruh detail dapat ditelusuri dengan pagination |

### 4. PEMBERSIHAN doPost (Sudah Dilakukan Manual)

**Sebelum:** ±10 definisi `doPost` duplikat di Code.gs (1 per file). Yang aktif hanya yang terakhir (JS "last definition wins").

**Sesudah:** user sudah **hapus manual 9 definisi lama**, sisakan **1 `doPost` final** (versi File #10). Diverifikasi via:
- Ctrl+F `function doPost` → **1 kemunculan**
- Deploy ulang → test login via PowerShell → `success: true` dengan token

**Status Code.gs:** bersih, tidak ada `doPost` duplikat. `doGet` hanya 1.

### 5. Data Test Saat Ini (Terbaru, untuk Frontend)
Report setting TA-8609B27B: SET-EF38F478
Siswa aktif (3) di 7A:

Andi Pratama (SIS-7C428B0C), NIS 2024201

Rina Wulandari (SIS-44BA0B2B), NIS 2024202

Joko Susilo (SIS-6EF40090), NIS 2024203

Nilai MTK 7A (Draft, PEM-F71816D8):

Andi=80, Rina=75, Joko=90 (rata 81.7, min 75, max 90)

Siswa nonaktif (arsip):

Ahmad Fauzi (Mutasi Keluar → Lulus, override test)

Citra Dewi (Lulus)

Siti Aminah, Budi Santoso, Citra Lestari (Lulus)

Dewi Sartika (Mutasi Keluar)

Alumni: 5 baris
Mutasi: 3 baris (1 masuk Dewi, 2 keluar: Ahmad & Dewi)

Guru aktif (3): administrator (admin), ahmadrahman2 (guru MTK 7A), Dedi (guru MTK 8B, wali 7A, pembina Pramuka, koordinator kokurikuler)

Ekskul: Pramuka (EKS-TEST01), Paskibra (EKS-C517AC97)
Kokurikuler: Proyek P5 (KOK-97371BCD), Daur Ulang Sampah (KOK-7CD42A17)

BACKUP pertama sudah dibuat: BKP-5D3DBED2 (3 file di folder Backup/)

text

### 6. Hutang Teknis (yang Tersisa untuk Fase 11)

1. **`_sanitizeRow` belum diterapkan** di endpoint 3A (sekolah, kepsek, TA) — response masih mentah (tanggal ISO, boolean). Perlu dirapikan saat refactor.
2. **`_buildReportData`** masih expose `password` di `wali_kelas` saat dipanggil via `previewReport` (hanya di PDF yang di-delete). Perlu tambah `delete clean.password` di level `_buildReportData`.
3. **`createMutationIn` tidak atomik** — jika insert siswa sukses lalu insert mutasi gagal, ada siswa tanpa catatan mutasi. Fase 11 bisa wrap `try-catch` atau pakai `LockService`.
4. **`createBackup` tanpa retensi** — backup menumpuk di folder. Fase 11 bisa tambah hapus backup > 30 hari.
5. **`_getSiswaAktifDiKelas`** sudah dipatch filter `aktif=TRUE`. Pastikan patch ini masih ada setelah pembersihan manual.
6. **Optimasi N+1** di `getGrades` dan `getMonitoringGrades` — baca full sheet `capaian_tp`, `deskripsi_rapor`. Untuk ≤200 siswa masih OK, tapi bisa dioptimasi.
7. **`getThemes`** tanpa tabel tema — agregasi dari kolom `tema` di `kokurikuler`. Kalau butuh metadata tema (deskripsi, fase), perlu sheet baru.
8. **Cache session vs role update** — kalau role guru berubah, user perlu login ulang.
9. **`doGet`** hanya untuk `ping` — bisa ditambah action read-only untuk kebutuhan frontend nanti.

### 7. Rencana Fase 11 (Refactor + Optimasi)

**Fase 11a — Refactor `Code.gs` Final**
- Satu file `Code.gs` rapi dengan struktur:
  - SECTION 1: CONSTANTS (CONFIG, STRUCTURE, AUTH_CONFIG, MASTER_B_CFG, SISWA_CFG, NILAI_CFG, MUTASI_CFG)
  - SECTION 2: UTILITIES (generateId, hashPassword, jsonResponse, ok, fail, _esc, _toDateString, _formatTanggalIndo)
  - SECTION 3: SPREADSHEET HELPERS (getMasterSS, getTransaksiSS, getArsipSS, getSheetData, appendRow, findRowByField, updateRowByField, _sanitizeRow)
  - SECTION 4: SESSION & AUTH HELPERS (createSession, getSession, destroySession, requireAuth, requireRole, getRolesForGuru, _ensure*)
  - SECTION 5: SETUP & MIGRASI (setupDatabase, _createSpreadsheet, addPembinaEkskulSheet, addKoordinatorKokurikulerSheet, addReportSettingSheet, migrateTextColumns, seedAdmin)
  - SECTION 6: HANDLERS (semua handle* per modul, urut)
  - SECTION 7: HTML/PDF HELPERS (dari File #8B)
  - SECTION 8: ROUTER (doGet + doPost — HANYA 1 masing-masing)
  - SECTION 9: MANUAL RUN (fungsi manual, cleanup, dll)
- Terapkan `_sanitizeRow` ke endpoint 3A (getSchool, getPrincipal, getAcademicYears, dll).
- Hapus `password` di `_buildReportData`.

**Fase 11b — Optimasi + Testing**
- Optimasi N+1 di `getGrades`/`getMonitoringGrades`
- Cache data master statis (mapel, kelas) per request
- Wrap `createMutationIn` dengan try-catch
- Retensi backup

**Fase 11c — UAT**
- Test end-to-end dari UI (setelah frontend ada)
- Atau manual via PowerShell untuk skenario lengkap

### 8. File Berikutnya: Frontend

**Setelah Fase 11 selesai**, masuk frontend:
- `app.js` — API client, session guard, modal/toast helper, router SPA
- `style.css` — global: sidebar, tabel, form, modal, toast, responsive
- `index.html` — login + shell
- Modul per role: dashboard admin/guru/wali/kepsek, master data, nilai, cetak, dll
- **WAJIB: modal custom (bukan alert/confirm), JS/CSS global**

**Catatan teknis frontend (dari konfigurasi.md):**
- Localhost dulu (XAMPP) → push ke GitHub
- Path relatif pakai `./` (forward slash)
- `.htaccess` hanya untuk localhost
- `Code.gs` tidak lewat GitHub (manual via editor)
- Fetch: POST + `Content-Type: text/plain`, body JSON, token di body

===== AKHIR KONTEN CHECKPOINT #5 =====

## Checkpoint #6 — Refactor Code.gs Final + Backend Selesai

**Tanggal:** 2026-11-25
**Status Backend:** ✅ 100% SELESAI (refactor final, 5700 baris, single file)

### 1. Progres Backend

| Fase | Modul | Status |
|------|-------|--------|
| 1–10 | Semua modul backend | ✅ SELESAI |
| 11a | Refactor Code.gs final (dedup, 1 doPost, konsolidasi helper) | ✅ SELESAI |
| 11b | Optimasi + UAT | ⏳ opsional nanti |
| Frontend | HTML/CSS/JS | ⏳ BERIKUTNYA |

### 2. Struktur Code.gs=Code.js Final

Single file `Code.gs` ~5700 baris, rapi per SECTION:
SECTION 1: CONSTANTS (~180 baris)
CONFIG, STRUCTURE, AUTH_CONFIG, MASTER_CFG, MASTER_B_CFG,
SISWA_CFG, NILAI_CFG, MUTASI_CFG

SECTION 2: UTILITIES (~150 baris)
generateId, generateToken, hashPassword, jsonResponse, ok, fail,
_esc, _toDateString, _formatTanggalIndo, _sanitizeRow

SECTION 3: SPREADSHEET HELPERS (~250 baris)
getMasterSS, getTransaksiSS, getArsipSS, getSheetData, appendRow,
findRowByField, updateRowByField, _getOrCreateFolder,
_uploadFileToDrive, _getActiveAcademicYear, _requireActiveYear,
_getSiswaAktifDiKelas, _generateUniqueUsername,
_createRiwayatKelasAwal

SECTION 4: SESSION & AUTH HELPERS (~300 baris)
createSession, getSession, destroySession, requireAuth, requireRole,
getRolesForGuru, _ensureCanManageKelas, _ensureCanManageTP,
_ensureCanManageNilai, _ensureCanManageEkskul,
_ensureCanManageKokurikuler, _getWaliKelasAccess,
_ensureCanManageStudent

SECTION 5: SETUP & MIGRASI (~450 baris)
setupDatabase, _createSpreadsheet, showDatabaseIds,
resetDatabaseProperties, _cleanupForRestart, migrateTextColumns,
addPembinaEkskulSheet, addKoordinatorKokurikulerSheet,
addReportSettingSheet, seedAdmin

SECTION 6a: HANDLERS AUTH & MASTER (~1600 baris)
handleLogin, handleLogout, handleCheckSession
handleGetSchool, handleUpdateSchool, handleUploadSchoolLogo,
handleUploadFoundationLogo
handleGetPrincipal, handleGetPrincipalHistory, handleCreatePrincipal,
handleUpdatePrincipal, handleUploadPrincipalSignature
handleGetAcademicYears, handleGetActiveSemester,
handleCreateAcademicYear, handleSetActiveSemester, handleCopyPreviousYear
handleGetTeachers, handleGetTeacherDetail, handleCreateTeacher,
handleUpdateTeacher, handleDeleteTeacher, handleResetTeacherPassword,
handleGenerateUsername
handleGetClasses, handleCreateClass, handleUpdateClass, handleDeleteClass
handleGetSubjects, handleCreateSubject, handleUpdateSubject,
handleUpdateSubjectOrder, handleUpdateSubjectAlias, handleDeleteSubject
handleGetStudents, handleGetStudentDetail, handleCreateStudent,
handleUpdateStudent, handleUploadStudentPhoto,
handleUpdateStudentStatus, handleDeleteStudent

SECTION 6b: HANDLERS LANJUTAN (~1800 baris)
MAPPING: handleGetTeachings, handleGetMyTeachings,
handleCreateTeaching, handleUpdateTeaching, handleDeleteTeaching,
handleGetHomeroomTeachers, handleGetMyHomeroomClass,
handleSetHomeroomTeacher, handleGetHomeroomHistory,
handleGetEkskulCoaches, handleAssignEkskulCoach,
handleRemoveEkskulCoach
TP: handleGetTP, handleGetTPByTeaching, handleCreateTP, handleUpdateTP,
handleDeleteTP, handleBulkCreateTP
NILAI: handleGetGrades, handleSaveGrade, handleSaveCapaianTP,
handleSaveAchievementTP, handleSaveUnfinishedTP,
handleGenerateDescription, handleSaveDescription,
handleFinalizeGrade, handleReopenGrade
WALI: handleGetAttendance, handleSaveAttendance,
handleGetHomeroomNote, handleSaveHomeroomNote,
handleGetMonitoringGrades, handleSavePromotion,
handleBulkPromotion, handleGetPromotionHistory,
handleUpdateRiwayatKelas
EKSKUL: handleGetExtracurriculars, handleCreateExtracurricular,
handleUpdateExtracurricular, handleDeleteExtracurricular,
handleAssignStudentExtracurricular,
handleGetStudentExtracurriculars, handleSaveExtracurricularGrade,
handleGetExtracurricularGrades
KOKURIKULER: handleGetThemes, handleCreateTheme, handleUpdateTheme,
handleDeleteTheme, handleGetActivities, handleCreateActivity,
handleUpdateActivity, handleDeleteActivity,
handleGetKoordinatorKokurikuler, handleAssignKoordinatorKokurikuler,
handleRemoveKoordinatorKokurikuler, handleAssignStudentCoCurricular,
handleSaveCoCurricularGrade, handleGetCoCurricularGrades
MUTASI/ALUMNI/BACKUP: handleCreateMutationIn, handleCreateMutationOut,
handleGetMutationHistory, handleGetAlumni, handleGraduateStudents,
handleCreateBackup, handleGetBackupHistory
DASHBOARD: handleGetDashboardAdmin, handleGetDashboardGuru,
handleGetDashboardWaliKelas, handleGetDashboardKepsek,
handleGetStatistikNilai, handleGetProgressPenilaian, handleGetAuditData

SECTION 7: HTML/PDF HELPERS (~700 baris)
_htmlToPdf, _commonCss, _buildReportData, _buildReportHtml,
_buildLedgerHtml, _buildStudentBookHtml, _buildTranscriptHtml,
handleGetReportSetting, handleUpdateReportSetting,
handlePreviewReport, handleGenerateReportPDF,
handleGenerateAllReportsPDF, handleGenerateLedgerPDF,
handleGenerateStudentBookPDF, handleGenerateTranscriptPDF

SECTION 8: ROUTER (~250 baris)
doGet (ping only)
doPost (switch semua 117 action) — HANYA 1

SECTION 9: MANUAL RUN (~100 baris)
checkProperties, verifySheets, flushAllSessions

text

### 3. Hasil Test Regresi Refactor

**Deployment `AKfycbwh-ZBhl1xcOZi2FHO2T_9rx_Cxok2tIB3bsl7fWetCGA-RNhkD6mPhCbln7HkukeSYew`:**
- 17/18 test LULUS
- 1 test gagal (Ping) = bug skrip test PowerShell, bukan backend


### 4. Perubahan Penting di Refactor

| Sebelum | Sesudah |
|---------|---------|
| 10 definisi `doPost` (tumpuk) | 1 definisi `doPost` |
| ~7377 baris | ~5700 baris (-23%) |
| `_sanitizeRow` hanya guru/kelas/mapel/siswa/ekskul/kok | Diterapkan juga di 3A (sekolah, kepsek, TA) |
| `password` wali terekspos di previewReport | Dihapus di `_buildReportData` |
| Helper `_ensure*` tersebar | Dikonsolidasi di SECTION 4 |
| `generateUsername` duplikat antar file | 1 implementasi `_generateUniqueUsername` |

### 5. Catatan Deploy

**URL production yang benar** (setelah "Anyone"):
https://script.google.com/macros/s/{DEPLOYMENT_ID}/exec

text

**DEPLOYMENT_ID lama:** `AKfycbwh-ZBhl1xcOZi2FHO2T_9rx_Cxok2tIB3bsl7fWetCGA-RNhkD6mPhCbln7HkukeSYew` (sudah "Anyone", tetap berfungsi)

**Untuk frontend nanti, gunakan URL dengan deployment ID yang sudah "Anyone".**

### 6. File Berikutnya: Frontend

**Struktur frontend:**
frontend/
├── style.css (global)
├── app.js (global: API client, auth, router, modal, toast)
├── index.html (login + shell)
└── pages/ (modul per role, dimuat dinamis)
├── dashboard.html
├── master-guru.html
├── master-siswa.html
├── nilai-input.html
├── cetak-rapor.html
└── ...

text

**Aturan frontend:**
- Fetch: POST + `Content-Type: text/plain`, body JSON, token di body
- Session token disimpan di `localStorage` (key: `erapor_token`)
- Alert/konfirmasi pakai **modal custom** (bukan `alert()`/`confirm()`)
- JS/CSS global — jangan duplikasi per halaman
- Path relatif pakai `./` (forward slash)
- Localhost dulu (XAMPP) → push GitHub
- Responsive: prioritas laptop > desktop > tablet > mobile (emergency)

**API client pattern:**
```javascript
async function apiCall(action, payload = {}, token = null) {
  const body = { action, token: token || localStorage.getItem('erapor_token'), payload };
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body),
    redirect: 'follow'
  });
  return await res.json();
}
Rencana Frontend:

File #F1: style.css — global design system

File #F2: app.js — API client + auth + router SPA + modal/toast helper

File #F3: index.html — login page + shell layout

File #F4–F10: Halaman per role (dashboard, master, nilai, cetak, dll)

===== AKHIR KONTEN CHECKPOINT #6 =====

===== KONTEN CHECKPOINT #7 =====
Checkpoint #7 — Progres Frontend (Paket P7–P10 sebagian)
Tanggal: 2026-11-27
Status Frontend: ⏳ BERJALAN (7 file LULUS, 1 file REVISI)

1. File Frontend yang Sudah LULUS
| File | Status | Catatan |
| --- | --- | --- |
| style.css | ✅ LULUS | Global design system (biru tua #1f4e78 + aksen #2e7d32) |
| app.js | ✅ LULUS | API client, router SPA, modal/toast custom, sidebar builder. Ditambahkan menu `tahun-ajaran` di `buildMenu()` dan `fileMap`. |
| index.html | ✅ LULUS | Login + shell. Kredit pengembang: **Kiki Husni Kamil, S.Pd.,Gr.** di footer login & sidebar. |
| pages/dashboard.html | ✅ LULUS | 4 section (admin/guru/wali/kepsek) dengan role guard |
| pages/master-sekolah.html | ✅ LULUS | Identitas + 2 logo. `normalizeDriveUrl()` untuk fix URL Drive (uc?export=view → lh3.googleusercontent.com/d/{id}). Tidak pakai `App.showLoading()` saat load. |
| pages/master-kepsek.html | ✅ LULUS | Kepala aktif + riwayat + upload TTD |
| pages/master-kelas.html | ✅ LULUS | CRUD kelas. Data test: 7A–7C, 8A–8C, 9A–9C (9 kelas) |
| pages/master-mapel.html | ✅ LULUS | 11 mapel aktif (PAI, PKN, BI, MTK, IPA, IPS, ENG, PJOK, INF, SBK, SUN) |
| pages/tahun-ajaran.html | ✅ LULUS | Kartu semester aktif + daftar TA + set aktif |
| pages/mapping-teaching.html | ✅ LULUS | Mapping guru–mapel–kelas per TA |
| pages/mapping-wali.html | ✅ LULUS | Mapping wali kelas (auto-tutup mapping lama) |
| pages/tp.html | ✅ LULUS | CRUD Tujuan Pembelajaran |

2. File yang Masih REVISI (belum LULUS final)
| File | Status | Masalah yang Ditemukan |
| --- | --- | --- |
| pages/nilai.html | ⏳ REVISI | (1) Bug: deskripsi tidak berubah saat TP diganti di modal. (2) UX: checkbox mutually exclusive (bukan radio). (3) Kolom deskripsi jadi textarea inline. (4) Tombol Preview jadi 1 tombol massal. (5) Auto-koreksi teks (huruf kecil setelah "mampu"/"kemampuan", hapus double dot). |

3. Keputusan Teknis Frontend (baru di Checkpoint ini)
| Topik | Keputusan |
| --- | --- |
| URL Google Drive | Frontend normalisasi `uc?export=view` → `lh3.googleusercontent.com/d/{id}` via `normalizeDriveUrl()`. Berlaku untuk logo, TTD, foto siswa. |
| Loading overlay | Tidak dipakai saat load halaman master (pakai spinner inline). `App.showLoading()` hanya untuk aksi berat (upload, save). |
| Modal capaian TP (nilai.html) | **Opsi A**: simpan langsung ke backend saat klik "Terapkan Perubahan" (bukan local state). Tujuannya agar `generateDescription` baca data terbaru. |
| Deskripsi di nilai.html | Textarea inline (min 60px, max 120px, resize vertical). Edit langsung di tabel. |
| Auto-koreksi deskripsi | Dilakukan saat klik "Simpan Nilai" via `sanitizeDescription()`: (a) huruf kecil setelah "mampu " & "kemampuan ", (b) hapus double dot, (c) pastikan diakhiri titik. |
| Tombol Preview (nilai.html) | 1 tombol di header → modal tabel ringkasan semua siswa (read-only). |
| Simpan Nilai (nilai.html) | Menyimpan 3 hal sekaligus: nilai + capaian TP (yang dirty) + deskripsi (yang dirty, dengan sanitize). |
| Kredit pengembang | **Kiki Husni Kamil, S.Pd.,Gr.** — terpasang di footer login & sidebar footer. |
| Bug fix app.js | Regex `/^#/?/` → `/^#\/?/` (escape slash) — memperbaiki error `App is not defined`. |

4. Struktur Menu Sidebar (final)
- Utama: Dashboard
- Master Data: Sekolah, Kepala Sekolah, **Tahun Ajaran** (baru), Guru, Siswa, Kelas, Mata Pelajaran
- Akademik: Mapping Guru-Mapel, Mapping Wali Kelas, Tujuan Pembelajaran, Input Nilai, Kehadiran, Catatan Wali, Monitoring Nilai, Kenaikan Kelas
- Ekstra & Kokurikuler: Ekstrakurikuler, Kokurikuler
- Cetak: Rapor, Leger, Buku Induk, Transkrip
- Arsip & Backup: Mutasi, Alumni, Backup Data
- Pengaturan: Pengaturan Cetak, Audit Data

5. Data Test Saat Ini (untuk lanjut verifikasi)
- TA Aktif: TA-8609B27B (2026/2027 Ganjil)
- Kelas: 7A–7C, 8A–8C, 9A–9C (9 kelas aktif)
- Mapel: 11 mapel aktif (PAI, PKN, BI, MTK, IPA, IPS, ENG, PJOK, INF, SBK, SUN)
- Guru aktif: administrator, ahmadrahman2 (MTK 7A), Dedi (MTK 8B + wali 7A)
- Siswa aktif 7A: Andi (SIS-7C428B0C), Rina (SIS-44BA0B2B), Joko (SIS-6EF40090)
- Nilai MTK 7A (Draft): Andi=80, Rina=75, Joko=90
- TP MTK D7 aktif: TP-01, TP-03, TP-04, TP-05, TP-06

6. Hutang Teknis Frontend
- `nilai.html` masih butuh verifikasi final setelah revisi (checkbox, textarea inline, auto-koreksi, preview massal).
- `normalizeDriveUrl()` sebaiknya dipindah ke `app.js` sebagai `App.normalizeDriveUrl()` agar bisa dipakai modul lain (foto siswa, TTD wali nanti).
- Backend `_uploadFileToDrive` idealnya return `lh3.googleusercontent.com/d/{id}` langsung (Fase 11b).

7. File Berikutnya (setelah nilai.html LULUS)
Paket P11 — Wali Kelas:
- pages/kehadiran.html
- pages/catatan-wali.html
- pages/monitoring-nilai.html
- pages/kenaikan.html

Atau lompat ke Paket P12 (ekskul.html + kokurikuler.html) jika lebih prioritas.

===== AKHIR KONTEN CHECKPOINT #7 =====

===== KONTEN CHECKPOINT #8 =====
Checkpoint #7 — Progres Frontend (Paket P7–P11) & Revisi Roadmap
Tanggal: 2026-11-27
Status Backend: ✅ 100% SELESAI (117 endpoint, Code.js ~5700 baris)
Status Frontend: ⏳ BERJALAN (16 file LULUS, 1 file REVISI, 2 fitur baru ditambahkan)

1. File Frontend yang Sudah LULUS
| File | Paket | Catatan |
| --- | --- | --- |
| style.css | Global | Design system (biru tua #1f4e78 + aksen #2e7d32). |
| app.js | Global | API client, router SPA, modal/toast. Ditambahkan menu `tahun-ajaran` & route. Fix regex `/^#\/?/`. |
| index.html | Global | Login + shell. **Kredit: Kiki Husni Kamil, S.Pd.,Gr.** di footer login & sidebar. |
| pages/dashboard.html | Dashboard | 4 section (admin/guru/wali/kepsek) dengan role guard. |
| pages/master-sekolah.html | P7 (Master) | Identitas + 2 logo. `normalizeDriveUrl()` untuk fix URL Drive. |
| pages/master-kepsek.html | P7 (Master) | Kepala aktif + riwayat + upload TTD. |
| pages/master-kelas.html | P7 (Master) | CRUD kelas. Data test: 7A–7C, 8A–8C, 9A–9C (9 kelas). |
| pages/master-mapel.html | P7 (Master) | 11 mapel aktif (PAI s.d. SUN). |
| pages/tahun-ajaran.html | P8 (Mapping) | Kartu semester aktif + daftar TA + set aktif. |
| pages/mapping-teaching.html | P8 (Mapping) | Mapping guru–mapel–kelas per TA. |
| pages/mapping-wali.html | P8 (Mapping) | Mapping wali kelas (auto-tutup mapping lama). |
| pages/tp.html | P9 (TP) | CRUD Tujuan Pembelajaran. |
| pages/kehadiran.html | P11 (Wali) | Input rekap S/I/A per kelas. Inline edit + bulk save. |
| pages/catatan-wali.html | P11 (Wali) | Input catatan sikap per siswa. Textarea inline + preview massal. |
| pages/monitoring-nilai.html | P11 (Wali) | Read-only rekap nilai lintas mapel. Sticky column nama. |
| pages/kenaikan.html | P11 (Wali) | Dropdown keputusan (Naik/Tinggal/Lulus/Mutasi) + bulk save. |

2. File yang Masih REVISI (Ditunda Sementara)
| File | Masalah / Rencana Revisi |
| --- | --- |
| pages/nilai.html | (1) UX: Ganti radio jadi checkbox mutually exclusive. (2) Kolom deskripsi jadi textarea inline. (3) Auto-koreksi teks (huruf kecil setelah "mampu"/"kemampuan", hapus double dot). (4) Tombol Preview jadi 1 tombol massal. (5) Saat "Terapkan Perubahan" capaian TP, tabel tidak boleh reload penuh (update DOM parsial agar fokus textarea tidak hilang). |

3. Update Roadmap Frontend (Fitur Baru)
| Fitur | Endpoint Backend | Implementasi Frontend |
| --- | --- | --- |
| **Tarik Data Tahun Lalu** | `copyPreviousYear` | Tambah tombol "🔄 Tarik Data Tahun Sebelumnya" di `pages/tahun-ajaran.html`. Muncul saat admin memilih/membuat TA baru. Menyalin: Pembelajaran, Wali, Kokurikuler, Riwayat Kelas (id_kelas dikosongkan). |
| **Bulk Assign Kelas** | `updateRiwayatKelas` (loop) atau `bulkAssignRiwayatKelas` (baru) | Buat halaman/modal baru `pages/assign-kelas.html`. Menampilkan daftar siswa aktif di TA baru yang `id_kelas`-nya kosong. Admin bisa pilih kelas tujuan massal (misal: semua siswa kelas 7A lama → pindah ke 8A). |

4. Keputusan Teknis Frontend (Baru di Checkpoint ini)
| Topik | Keputusan |
| --- | --- |
| URL Google Drive | Frontend normalisasi `uc?export=view` → `lh3.googleusercontent.com/d/{id}` via `normalizeDriveUrl()`. Berlaku untuk logo, TTD, foto siswa. |
| Loading overlay | Tidak dipakai saat load halaman master (pakai spinner inline). `App.showLoading()` hanya untuk aksi berat (upload, save). |
| Modal capaian TP (nilai.html) | **Opsi A**: simpan langsung ke backend saat klik "Terapkan Perubahan" (bukan local state). Tujuannya agar `generateDescription` baca data terbaru. |
| Kredit Pengembang | **Kiki Husni Kamil, S.Pd.,Gr.** — terpasang di footer login & sidebar footer. |

5. Data Test Saat Ini (untuk lanjut verifikasi)
- TA Aktif: TA-8609B27B (2026/2027 Ganjil)
- Kelas: 7A–7C, 8A–8C, 9A–9C (9 kelas aktif)
- Mapel: 11 mapel aktif
- Guru aktif: administrator, ahmadrahman2 (MTK 7A), Dedi (MTK 8B + wali 7A)
- Siswa aktif 7A: Andi (SIS-7C428B0C), Rina (SIS-44BA0B2B), Joko (SIS-6EF40090)
- Nilai MTK 7A (Draft): Andi=80, Rina=75, Joko=90

6. Hutang Teknis Frontend & Backend
- `nilai.html` masih butuh verifikasi final setelah revisi (checkbox, textarea inline, auto-koreksi, preview massal, DOM update parsial).
- `normalizeDriveUrl()` sebaiknya dipindah ke `app.js` sebagai `App.normalizeDriveUrl()` agar bisa dipakai modul lain.
- Backend `_uploadFileToDrive` idealnya return `lh3.googleusercontent.com/d/{id}` langsung (Fase 11b).
- **Bulk Assign Kelas**: Backend saat ini hanya punya `updateRiwayatKelas` (1 per request). Jika frontend loop untuk 200 siswa akan lambat. Perlu tambah endpoint `bulkAssignRiwayatKelas` di `Code.js` nanti sebelum fitur ini dipakai produksi.

7. File Berikutnya (Setelah nilai.html LULUS)
Paket P12 — Ekstra & Kokurikuler:
- pages/ekskul.html (Master ekskul + input nilai pembina)
- pages/kokurikuler.html (Tema, kegiatan, input nilai koordinator)

Atau lompat ke fitur baru:
- pages/assign-kelas.html (Bulk Assign Kelas untuk TA baru)
- Update pages/tahun-ajaran.html (Tambah tombol Tarik Data Tahun Lalu)

===== AKHIR KONTEN CHECKPOINT #8 =====

===== KONTEN CHECKPOINT #9 =====
Checkpoint #9 — Frontend Selesai 100% & Penyempurnaan UI/UX Final
Tanggal: 2026-11-30
Status Backend: ✅ 100% SELESAI (117 endpoint, Code.js ~5700 baris)
Status Frontend: ✅ 100% SELESAI (26 file HTML + 3 file global LULUS)

1. Patch & Penyempurnaan UI/UX Terbaru
| File | Patch / Perubahan | Tujuan |
| --- | --- | --- |
| app.js | Logout redirect `window.location.href = 'index.html'` → `'./'` | URL lebih bersih, tidak bergantung nama file root. |
| app.js + index.html | Tambah `<span id="user-avatar">U</span>` di topbar | Fix selector `qs('#user-avatar')` agar huruf avatar terupdate otomatis saat login. |
| audit.html | `setStatCard` pakai `classList.add/remove('stat-card-warning')` | Hapus inline style, pindahkan styling ke CSS agar konsisten. |
| style.css | Tambah `.stat-card.stat-card-warning` (border warning, bg #fff8e1) | Mendukung patch audit.html di atas. |
| audit.html | Fallback ke TA pertama jika tidak ada TA aktif; empty state jika 0 TA | Mencegah halaman blank/error jika database baru di-setup. |
| audit.html | Guard `if (!currentTA)` di `loadAuditData` | Mencegah loading spinner stuck selamanya. |
| audit.html | Tambah `title` tooltip di link `#/nilai` | UX: user tahu tujuan link sebelum diklik. |
| audit.html | Tambah info dinamis "X dari Y item" (tbl-khd-info, dll) | UX: user tahu ada batasan truncation (max 50/100 item). |

2. Daftar File Frontend Final (Total 29 File)
A. Global (3 file):
  ✅ style.css (Design system, responsive, print styles)
  ✅ app.js (API client, SPA router, custom modal/toast, role guard)
  ✅ index.html (Login page + App shell + kredit pengembang)

B. Dashboard (1 file):
  ✅ dashboard.html (4 section: admin, guru, wali, kepsek)

C. Master Data (6 file):
  ✅ master-sekolah.html, master-kepsek.html, master-guru.html
  ✅ master-siswa.html, master-kelas.html, master-mapel.html

D. Mapping & Tahun Ajaran (4 file):
  ✅ tahun-ajaran.html, mapping-teaching.html
  ✅ mapping-wali.html, mapping-pembina.html

E. Akademik (6 file):
  ✅ tp.html, nilai.html (revisi final: checkbox, textarea inline, auto-koreksi)
  ✅ kehadiran.html, catatan-wali.html, monitoring-nilai.html, kenaikan.html

F. Ekstra & Kokurikuler (2 file):
  ✅ ekskul.html (dengan toggle nonaktif), kokurikuler.html (fix role koordinator)

G. Cetak Dokumen (4 file):
  ✅ cetak-rapor.html, cetak-leger.html
  ✅ cetak-buku-induk.html (dengan mass download), cetak-transkrip.html

H. Arsip & Pengaturan (5 file):
  ✅ mutasi.html, alumni.html (fix tombol close modal)
  ✅ backup.html, pengaturan-cetak.html, audit.html (fix CSS & fallback)

3. Keputusan Teknis Final Frontend
| Topik | Keputusan |
| --- | --- |
| Arsitektur | SPA berbasis hash router (`#/page-name`). 1 file HTML = 1 halaman. |
| State Management | Local state (`localNilai`, `dirtyNilai`, dll) untuk track perubahan sebelum bulk save. |
| Modal & Alert | 100% custom modal (`App.showModal`, `confirmDialog`). Tidak ada `alert()`/`confirm()` native. |
| URL Google Drive | Frontend normalisasi `uc?export=view` → `lh3.googleusercontent.com/d/{id}` via `normalizeDriveUrl()`. |
| Loading Overlay | Hanya dipakai untuk aksi berat (upload, generate PDF, backup). Load halaman pakai spinner inline. |
| Role Guard | Diterapkan di 3 layer: Sidebar menu (`app.js`), Route access (backend), dan UI elements (frontend). |
| Kredit Pengembang | Kiki Husni Kamil, S.Pd.,Gr. (terpasang di footer login & sidebar). |

4. Catatan Teknis & Hutang Teknis (Untuk Production)
- **Cache Session vs Role Update:** Jika role guru diubah admin (misal: ditunjuk jadi wali kelas), guru tersebut **wajib login ulang** agar session cache ter-refresh.
- **Performa PDF Massal:** `generateAllReportsPDF` untuk kelas berisi 30+ siswa bisa memakan waktu 15-30 detik. UI sudah ada loading overlay, tapi perlu di-monitor di server GAS (max execution time 6 menit).
- **N+1 Query:** Endpoint `getGrades` dan `getMonitoringGrades` membaca full sheet `capaian_tp` & `deskripsi_rapor`. Aman untuk ≤ 300 siswa. Jika > 500 siswa, perlu optimasi indexing di backend.
- **Backup Retensi:** `createBackup` tidak auto-hapus backup lama. Admin perlu manual hapus dari folder Google Drive jika penuh.
- **Auto-koreksi Deskripsi:** Hanya berjalan di frontend saat klik "Simpan Nilai" (`sanitizeDescription`). Jika admin edit manual via sheet, tidak ada auto-koreksi.

5. Roadmap Selanjutnya (Production & UAT)
Karena seluruh roadmap fitur (Backend + Frontend) sudah 100% selesai, fokus selanjutnya:
1. **UAT (User Acceptance Testing):** Uji coba end-to-end dengan data dummy volume besar (misal: 100 siswa, 15 guru).
2. **Deployment Production:** Pastikan deployment ID di `app.js` (`CONFIG.API_URL`) sudah pointing ke versi "Anyone" yang terbaru.
3. **User Training:** Buat panduan singkat (PDF/Video) untuk Admin, Guru, dan Wali Kelas.
4. **Go-Live:** Migrasi data real dari Excel/Dapodik ke Google Sheets via `createStudent` / `createTeacher` bulk.

===== AKHIR KONTEN CHECKPOINT #9 =====

===== KONTEN CHECKPOINT #9 (TAMBAHAN: PEKERJAAN TERTUNDA) =====
Daftar Pekerjaan Tertunda (Pending/Deferred) & Hutang Teknis
Status: Belum dieksekusi, dijadwalkan untuk Fase Production / UAT.

1. Fitur Frontend yang Belum Dibuat (Planned but Not Coded)
| No | Fitur / File | Konteks & Tujuan | Status Backend |
|:---|:---|:---|:---|
| 1 | **`pages/assign-kelas.html`** | Halaman untuk memindahkan siswa dari "Kelas Kosong" ke kelas baru secara massal setelah naik kelas. | ❌ Belum ada endpoint bulk (hanya `updateRiwayatKelas` satuan). |
| 2 | **Tombol "Tarik Data Tahun Lalu"** di `tahun-ajaran.html` | Tombol di UI untuk memanggil `copyPreviousYear` saat admin membuat TA baru (menyalin mapping, wali, riwayat kelas). | ✅ Endpoint `copyPreviousYear` sudah ada. |
| 3 | **`pages/profil.html`** | Halaman untuk user melihat & mengedit biodata sendiri. Link sudah ada di dropdown user (`#/profil`) tapi akan 404. | ✅ Endpoint `getTeacherDetail` & `updateTeacher` sudah ada. |
| 4 | **`pages/ganti-password.html`** | Halaman untuk user mengubah password sendiri. Link sudah ada di dropdown user (`#/ganti-password`) tapi akan 404. | ❌ Belum ada endpoint `changePassword` (perlu ditambah). |

2. Hutang Teknis Backend (`Code.js`)
| No | Item | Penjelasan |
|:---|:---|:---|
| 1 | **Endpoint `bulkAssignRiwayatKelas`** | Saat ini frontend harus loop `updateRiwayatKelas` untuk 200 siswa (lambat/timeout). Perlu endpoint baru yang menerima array `{id_riwayat, id_kelas}`. |
| 2 | **Format URL Google Drive** | Fungsi `_uploadFileToDrive` masih return `https://drive.google.com/uc?export=view&id=...`. Seharusnya return `https://lh3.googleusercontent.com/d/{id}` agar gambar tidak diblokir hotlink. |
| 3 | **`_sanitizeRow` untuk Endpoint 3A** | Endpoint `getSchool`, `getPrincipal`, `getAcademicYears` masih return data mentah (tanggal format ISO, boolean). Perlu diformat konsisten seperti modul lain. |
| 4 | **Retensi Backup Otomatis** | `createBackup` menumpuk file di folder Drive selamanya. Perlu logika hapus backup > 30 hari. |
| 5 | **Endpoint `changePassword`** | Untuk fitur Ganti Password di UI user, backend butuh handler baru yang memvalidasi password lama sebelum update. |

3. Hutang Teknis Frontend (`app.js` / Global)
| No | Item | Penjelasan |
|:---|:---|:---|
| 1 | **Globalisasi `normalizeDriveUrl()`** | Saat ini fungsi normalisasi URL Drive ada di dalam `master-sekolah.html` dan `master-kepsek.html`. Seharusnya dipindah ke `app.js` sebagai `App.normalizeDriveUrl()` agar bisa dipakai di `master-siswa.html` (foto), dll. |
| 2 | **Route `profil` & `ganti-password`** | Menambahkan kedua route ini ke `fileMap` di `app.js` agar tidak 404 saat diklik dari dropdown user. |

4. Rekomendasi Urutan Pengerjaan (Fase Production)
1. **Prioritas 1 (Sangat Penting):** `bulkAssignRiwayatKelas` (Backend) + `pages/assign-kelas.html` (Frontend). Ini wajib agar admin tidak pusing assign kelas satu per satu.
2. **Prioritas 2 (Penting):** Tombol "Tarik Data Tahun Lalu" di `tahun-ajaran.html` (Frontend only, backend sudah siap).
3. **Prioritas 3 (Pelengkap UI):** `pages/profil.html` + `pages/ganti-password.html` + Endpoint `changePassword`.
4. **Prioritas 4 (Optimasi):** Refactor `_uploadFileToDrive` & `normalizeDriveUrl()` global.

===== AKHIR KONTEN CHECKPOINT #9 (TAMBAHAN) =====

===== KONTEN CHECKPOINT #10 =====
Checkpoint #10 — Migrasi Data Massal & Perbaikan Leading Zero
Tanggal: 2026-11-30
Status: ✅ Patch Backend Selesai, Aturan AI Ditetapkan, Data 204 Siswa Siap Import

1. Progres Fase
| Fase | Modul | Status |
| --- | --- | --- |
| 1–10 | Semua modul backend | ✅ SELESAI |
| 11 | Refactor final + Optimasi + Testing UAT | ✅ SELESAI |
| Frontend | HTML/CSS/JS (29 file) | ✅ SELESAI |
| Migrasi Data | Import massal siswa & fix leading zero | ⏳ BERJALAN |

2. Masalah & Solusi Teknis (Leading Zero)
| Masalah | Solusi yang Diterapkan |
| --- | --- |
| Google Sheets auto-detect angka dan menghapus `0` di depan (misal: `0812...` jadi `812...`) | Tambahkan prefix apostrophe (`'`) saat `appendRow` dan `updateRowByField` untuk field tertentu. |
| Apostrophe muncul di tampilan frontend | Fungsi `_sanitizeRow` dimodifikasi untuk memotong 1 karakter pertama (`'`) jika ada, saat data dibaca dari sheet. |
| Skrip test PowerShell gagal validasi | Format CSV harus 36 kolom (frontend membungkus 32 kolom data user dengan 4 kolom sistem: `id_siswa`, `foto_url`, `status_siswa`, `aktif`). |

3. Patch Backend (`Code.js`) yang Diterapkan
- **Konstanta Baru:** `TEXT_FIELD_NAMES` (berisi `nis`, `nisn`, `nomor_hp`, `nomor_hp_orangtua`, `nomor_hp_wali`, `kode_pos`, `rt`, `rw`).
- **`appendRow()`:** Memeriksa jika header ada di `TEXT_FIELD_NAMES`, lalu menambahkan `'` di depan nilai sebelum `sheet.appendRow()`.
- **`updateRowByField()`:** Logika yang sama dengan `appendRow()` untuk memastikan update tidak menghilangkan `0`.
- **`_sanitizeRow()`:** Menambahkan loop `Object.keys(out)` untuk mendeteksi dan menghapus prefix `'` di awal string, memastikan frontend menerima data bersih.

4. Aset & Aturan Baru
- **File `aturan_import_csv.md`:** Dibuat sebagai *knowledge base* wajib. Setiap kali meminta AI mengonversi data mentah (copy-paste Excel) ke CSV, file ini dilampirkan agar AI:
  1. Memperlakukan kolom ID/HP sebagai **TEKS** (bukan angka).
  2. Menggunakan header 32 kolom yang persis sesuai frontend.
  3. Melakukan normalisasi otomatis (Agama, format tanggal, default wilayah).
- **Dataset 204 Siswa:** Berhasil dikonversi, dibersihkan, dan siap di-copy-paste ke file `.csv` untuk diunggah via fitur Import di `master-siswa.html`.

5. Langkah Wajib Sebelum Import Produksi
1. Buka editor Google Apps Script.
2. Pilih fungsi `migrateTextColumns` dari dropdown dan klik **Run**. (Ini akan mengunci format kolom di sheet `siswa` menjadi Text `@` secara permanen).
3. Deploy ulang GAS (New Version).
4. Hapus data dummy/test lama di sheet `siswa`.
5. Upload file CSV 204 siswa melalui UI frontend.
6. Verifikasi via skrip PowerShell 36-kolom atau cek langsung di spreadsheet bahwa NIS/NISN/HP tetap memiliki `0` di depan.

6. Rencana Selanjutnya (Setelah Import Berhasil)
Fokus beralih ke pekerjaan tertunda (Pending) dari Checkpoint #9:
1. **Prioritas 1:** Backend `bulkAssignRiwayatKelas` + Frontend `pages/assign-kelas.html` (untuk memindahkan siswa naik kelas secara massal tanpa loop API yang lambat).
2. **Prioritas 2:** Menambahkan tombol "🔄 Tarik Data Tahun Lalu" di `pages/tahun-ajaran.html` (memanfaatkan endpoint `copyPreviousYear` yang sudah ada).
3. **Prioritas 3:** Halaman `profil.html` dan `ganti-password.html` + endpoint `changePassword`.
===== AKHIR KONTEN CHECKPOINT #10 =====

===== KONTEN CHECKPOINT #11 =====
Checkpoint #11 — Progres Backend Simpan Nilai & Perbaikan Simpan Deskripsi
Tanggal: 2026-12-02
Status: Patch diterapkan lokal; menunggu deploy dan uji langsung

1. Patch Backend (`Code.js`)
- Menambahkan pencatatan progres penyimpanan nilai per siswa menggunakan `CacheService` dengan masa berlaku 600 detik.
- Menambahkan handler `getGradeSaveProgress` dengan validasi ID progres dan pembatasan akses kepada pemilik progres.
- `handleSaveGrade` memperbarui progres setelah setiap item diproses serta melaporkan jumlah berhasil dan gagal.

2. Patch Frontend (`pages/nilai.html`)
- Menambahkan polling progres backend selama proses simpan nilai batch.
- Memeriksa `res.success` saat menyimpan deskripsi; deskripsi yang gagal tetap ditandai agar dapat dicoba ulang.
- Mengirim deskripsi kosong agar pengosongan deskripsi ikut tersimpan.
- Menampilkan kegagalan nilai yang dilaporkan backend dalam ringkasan proses.

3. Validasi
- Pemeriksaan sintaks `Code.js` dan skrip inline `nilai.html` lulus.
- Uji backend tiruan menghasilkan progres akhir 2/2 dengan satu item berhasil dan satu gagal.
- Diagnostics editor tidak menemukan error.
- Belum diuji langsung pada deployment Google Apps Script atau browser.

4. Langkah Berikutnya
1. Deploy versi terbaru `Code.js` di Google Apps Script dan pastikan `pages/nilai.html` terbaru digunakan.
2. Uji simpan pada kelas dengan beberapa siswa dan pastikan progres bergerak berdasarkan pemrosesan backend.
3. Uji nilai gagal/invalid serta simpan deskripsi berhasil, gagal, dan dikosongkan; pastikan kegagalan dapat dicoba ulang.
4. Pastikan owner check dan pembacaan progres berjalan pada deployment sebenarnya.
===== AKHIR KONTEN CHECKPOINT #11 =====

===== KONTEN CHECKPOINT #12 =====
Checkpoint #12 — Salin Data Antar Semester dan Tahun Ajaran
Tanggal: 2026-12-02
Status: Patch backend dan frontend selesai lokal; menunggu deploy/uji langsung

1. Perubahan Frontend (`pages/tahun-ajaran.html`)
- Menggunakan halaman Tahun Ajaran yang sudah ada; tidak membuat halaman baru.
- Menampilkan aksi "Salin Semester Sebelumnya" untuk target Genap jika tersedia sumber Ganjil pada tahun ajaran yang sama.
- Menampilkan aksi "Tarik Data Tahun Lalu" untuk target Ganjil jika tersedia sumber Genap dari tahun ajaran sebelumnya.
- Konfirmasi mencantumkan periode sumber/tujuan serta menjelaskan data yang tidak disalin dan apakah kelas perlu dipetakan ulang.
- Hasil menampilkan jumlah data baru dan data yang sebelumnya sudah ada.

2. Perubahan Backend (`Code.js`)
- `copyPreviousYear` divalidasi untuk perpindahan dari Genap tahun sebelumnya ke Ganjil tahun berikutnya. Membuat riwayat siswa aktif dengan kelas kosong, sehingga kelas perlu dipetakan untuk tahun ajaran baru.
- Menambahkan `copyPreviousSemester`, khusus perpindahan Ganjil ke Genap pada tahun ajaran yang sama; pemetaan kelas siswa tetap sama.
- Kedua alur menyalin penugasan pembelajaran, wali kelas aktif, pembina ekskul, dan koordinator kokurikuler; nilai dan kegiatan kokurikuler global tidak disalin.
- Menambahkan validasi admin, penguncian proses, serta pencegahan duplikasi saat proses dijalankan ulang. Penyalinan semester menolak riwayat kelas ganda atau konflik pemetaan.
- Menambahkan dispatch API `copyPreviousSemester`.

3. Dokumentasi dan Validasi
- Memperbarui `documents/end_point_appscript.md` untuk kedua endpoint beserta syarat sumber/tujuan.
- Sintaks `Code.js` dan skrip inline halaman lulus pemeriksaan.
- Uji mock backend mencakup penyalinan tahunan, kelas semester yang dipertahankan, data kokurikuler global tidak terduplikasi, pengulangan aman, dan pasangan periode tidak valid ditolak.
- Uji mock frontend memastikan kedua aksi ditampilkan hanya untuk target yang memiliki sumber yang sesuai.
- Belum diuji pada deployment Google Apps Script atau browser langsung.

4. Langkah Berikutnya
1. Deploy versi terbaru `Code.js` dan pastikan `pages/tahun-ajaran.html` terbaru digunakan.
2. Uji perpindahan Ganjil ke Genap dan pastikan pemetaan siswa tetap di kelas yang sama.
3. Uji perpindahan Genap ke Ganjil tahun ajaran baru dan lanjutkan pemetaan kelas siswa.
4. Pastikan penugasan guru/wali/pembina/koordinator dan jumlah hasil sesuai data aktual.
===== AKHIR KONTEN CHECKPOINT #12 =====

===== KONTEN CHECKPOINT #13 =====
Checkpoint #13 — Perbaikan PDF Gabungan Mode Scan dan Baris Kosong Ekskul
Tanggal: 2026-12-02
Status: Patch lokal selesai; perlu deploy dan verifikasi langsung

1. Tabel Ekskul Kosong
- Menambahkan marker khusus untuk baris ekskul kosong.
- Saat siswa belum memiliki data ekskul, generator mempertahankan satu baris kosong di bawah header; baris placeholder kosong lain tetap dibersihkan.
- Berlaku untuk PDF siswa tunggal dan PDF gabungan kelas.

2. PDF Gabungan TTD Scan
- Blob TTD privat dari Google Drive di-cache selama satu proses PDF gabungan agar tidak dibaca berulang untuk setiap siswa.
- Menambahkan optimasi gambar TTD di browser: ukuran maksimal 640 × 300 piksel dan dikirim sebagai JPEG kualitas 82% saat upload melalui Master Guru/Master Kepala Sekolah.
- TTD yang sudah terunggah sebelumnya tidak otomatis diubah; unggah ulang melalui halaman Master Guru dan Master Kepala Sekolah untuk menggunakan file hasil optimasi.

3. Validasi
- Sintaks `Code.js`, `app.js`, dan skrip halaman cetak/guru/kepala sekolah lulus.
- Uji mock memastikan baris kosong ekskul tersisa satu, blob TTD hanya dibaca sekali untuk penyisipan berulang, dan helper optimasi menghasilkan JPEG.
- Belum diuji pada Google Apps Script atau browser langsung; penyebab spesifik `Network error: Failed to fetch` belum dapat dikonfirmasi dari lingkungan lokal.

4. Langkah Berikutnya
1. Deploy versi terbaru `Code.js`, `app.js`, `pages/cetak-rapor.html`, `pages/master-guru.html`, dan `pages/master-kepsek.html`.
2. Unggah ulang TTD wali kelas dan kepala sekolah supaya ukurannya dioptimalkan.
3. Uji PDF gabungan mode Basah untuk siswa tanpa ekskul, lalu mode Scan untuk satu kelas.
4. Jika masih gagal, periksa log eksekusi Apps Script serta ukuran PDF/progres backend untuk memastikan apakah tersisa batas waktu atau ukuran respons.
===== AKHIR KONTEN CHECKPOINT #13 =====

===== KONTEN CHECKPOINT #14 =====
Checkpoint #14 — Unduhan PDF Gabungan Bertahap
Tanggal: 2026-12-02
Status: Patch lokal selesai; perlu deploy dan verifikasi langsung

1. Perubahan Unduhan PDF Kelas
- PDF gabungan sekarang disimpan sebagai file sementara di folder `TEMP_RAPOR_DOWNLOADS`, bukan dikirim sebagai satu respons Base64 besar.
- Backend menyediakan endpoint untuk mengambil PDF per potongan 512 KiB kurang 2 byte agar potongan Base64 dapat disambung tanpa merusak padding.
- Pengambilan dan penghapusan file terikat ke `id_guru` pemilik sesi. File sementara dibersihkan setelah unduhan; file yang tertinggal dibersihkan saat proses unduhan berikutnya setelah TTL 30 menit.
- Frontend merangkai potongan, menampilkan progres unduhan, memulai unduhan PDF, lalu meminta cleanup. Jalur respons Base64 lama tetap didukung selama transisi deployment.

2. Validasi
- Sintaks `Code.js` dan skrip inline `pages/cetak-rapor.html` lulus pemeriksaan Node.js.
- Mock backend dan frontend memverifikasi penyusunan ulang byte PDF lintas beberapa potongan, penolakan akses pengguna lain/offset tidak valid, serta cleanup file dan metadata.
- Belum diuji pada Google Apps Script atau browser langsung; penyebab spesifik `Network error: Failed to fetch` belum terkonfirmasi.

3. Langkah Berikutnya
1. Deploy `Code.js` dan `pages/cetak-rapor.html` secara bersamaan.
2. Uji unduh PDF gabungan untuk kelas dengan TTD scan wali kelas dan kepala sekolah.
3. Jika proses gagal sebelum unduhan bertahap dimulai, periksa log eksekusi Apps Script untuk memastikan apakah masih terjadi timeout saat membuat PDF.
===== AKHIR KONTEN CHECKPOINT #14 =====

===== KONTEN CHECKPOINT #15 =====
Checkpoint #15 — Diagnosis Timeout Backend PDF Gabungan
Tanggal: 2026-12-03
Status: Instrumentasi lokal selesai; perlu deploy dan tes terarah

1. Temuan
- Uji PowerShell login berhasil, menemukan kelas 7B pada TA 2026/2027 Ganjil, tetapi API hanya menemukan 1 siswa aktif; tes dihentikan sampai jumlah yang diharapkan diubah menjadi 1.
- Dengan satu siswa, permintaan `generateAllReportsPDF` tetap mengalami timeout pada sisi klien sebelum menerima `download_id`; endpoint potongan PDF tidak terpanggil.
- Riwayat Apps Script memuat beberapa eksekusi `doPost` berstatus `Timed Out` setelah sekitar 360 detik dengan `Exceeded maximum execution time`. Ini mengarah ke batas waktu eksekusi backend, bukan tahap transfer potongan.

2. Instrumentasi
- Menambahkan log `[REPORT_PDF_DIAG]` berisi progress ID, nama tahap, event mulai/selesai/error, durasi tahap dan total waktu.
- Tahap yang dicatat meliputi pemuatan siswa, pembentukan data rapor, pengisian dokumen, penggabungan dokumen, ekspor PDF, serta penyimpanan file sementara di Drive.
- Log tidak menyertakan token, password, nama, atau ID siswa.
- Karena log eksekusi tidak terlihat pada detail Web App, tahap diagnostik terakhir juga disimpan terpisah di Script Cache selama 6 jam dan disertakan pada respons `getReportGenerationProgress`.

3. Validasi dan Langkah Berikutnya
- `node --check Code.js` serta mock persistensi, pembacaan endpoint progres, TTL, dan pemfilteran detail error lulus.
- Belum diuji pada Apps Script.
1. Deploy `Code.js` terbaru.
2. Ulangi uji PowerShell untuk satu siswa; pada blok `catch`, panggil `getReportGenerationProgress` menggunakan progress ID tes.
3. Baca field `data.diagnostic`; event `start` terakhir tanpa `done` menunjukkan operasi yang mencapai batas waktu.
===== AKHIR KONTEN CHECKPOINT #15 =====

===== KONTEN CHECKPOINT #16 =====
Checkpoint #16 — Menelusuri Respons doPost PDF Gabungan
Tanggal: 2026-12-03
Status: Instrumentasi lanjutan lokal selesai; perlu deploy dan tes terarah

1. Temuan Terbaru
- Uji satu siswa mencapai diagnostik `stage=request`, `event=completed` pada 325.159 ms, tetapi PowerShell tetap timeout pada action `generateAllReportsPDF`.
- Ini membuktikan handler laporan mencapai penanda akhir, tetapi belum membuktikan respons JSON berhasil dibuat/dikirim oleh `doPost`.
- Eksekusi membuat PDF sementara; respons klien tidak membawa `download_id`, sehingga cleanup normal dari klien tidak terpanggil.

2. Instrumentasi Lanjutan
- Diagnostik cache kini menyimpan riwayat hingga 80 event selama 6 jam dan menyertakannya melalui `getReportGenerationProgress`.
- Event akhir menyimpan metadata unduhan yang aman, termasuk `download_id`, agar endpoint potongan dapat diuji setelah respons awal timeout.
- Menambahkan penanda `doPost_handler_returned` dan awal/selesai `doPost_json_response` untuk membedakan hasil handler dari pembuatan respons web app.
- Tidak ada detail stack error yang dimasukkan ke diagnostik cache.

3. Validasi dan Langkah Berikutnya
- Sintaks `Code.js` serta mock riwayat diagnostik, metadata unduhan, TTL, dan penyaringan detail error lulus.
- Belum diuji pada Apps Script.
1. Deploy versi `Code.js` terbaru.
2. Jalankan sekali lagi tes satu siswa dengan catch PowerShell yang mencetak `diagnostic_history`.
3. Jika riwayat berisi `download_id`, uji satu potongan melalui `getReportPdfChunk`; pastikan file dibersihkan di `finally`.
4. Gunakan event `doPost_json_response` terakhir untuk memastikan apakah kendala ada sebelum atau sesudah respons JSON dibuat.
===== AKHIR KONTEN CHECKPOINT #16 =====

===== KONTEN CHECKPOINT #17 =====
Checkpoint #17 — ZIP Rapor Kelas per Siswa
Tanggal: 2026-12-03
Status: Code.js telah dideploy; uji ZIP oleh pengguna berhasil

1. Temuan
- Uji nyata `generateReportPDF` untuk satu siswa berhasil dalam 22.467 ms dan menghasilkan PDF valid 107.817 byte.
- Daftar API dan sheet sama-sama menunjukkan kelas 7B memiliki 23 siswa aktif.
- Proses satu permintaan massal kelas sebelumnya terkena batas waktu Apps Script; UI sekarang menghindari satu permintaan panjang.

2. Perubahan
- Tombol cetak massal memanggil `generateReportPDF` satu siswa per permintaan secara berurutan, menampilkan progres per siswa, lalu menyusun dan mengunduh satu ZIP lokal di browser.
- ZIP menggunakan penyimpanan tanpa kompresi tambahan; nama PDF diberi nomor urut. Jika pembuatan satu PDF gagal atau hasilnya bukan PDF valid, proses berhenti dan tidak mengunduh arsip parsial.
- Helper ZIP diuji tanpa pustaka eksternal; PDF tetap di browser dan tidak dibuat sebagai file PDF Drive terpisah.
- Dokumen Google Docs sementara dipindahkan ke Sampah setelah konversi berhasil maupun gagal. Kegagalan pembersihan dilaporkan melalui respons API.
- Pemindahan ke Sampah bukan penghapusan permanen langsung dari Drive.

3. Validasi
- `node --check Code.js` dan pemeriksaan sintaks skrip inline `pages/cetak-rapor.html` lulus.
- ZIP hasil helper dapat dibaca oleh Python `zipfile`; nama UTF-8, CRC, dan isi kedua PDF uji diverifikasi.
- Pengguna mengonfirmasi `Code.js` telah dideploy dan perubahan ZIP telah diuji; hasilnya OK.

4. Langkah Berikutnya
1. Pertimbangkan fitur lanjutkan/coba ulang unduhan jika proses panjang terputus.
2. Pantau apakah dokumen `TEMP_RAPOR_*` dibersihkan dengan benar, terutama setelah kegagalan pembuatan PDF.
===== AKHIR KONTEN CHECKPOINT #17 =====

===== KONTEN CHECKPOINT #18 =====
Checkpoint #18 — Penanganan UI Saat API Lambat
Tanggal: 2026-12-04
Status: Perubahan lokal selesai; perlu deploy dan verifikasi pengguna

1. Temuan
- Uji browser berhasil login sebagai administrator; setelah menunggu, dashboard dan data tampil.
- Saat lambat, tampilan awal memperlihatkan shell tanpa nama/menu karena aplikasi menunggu verifikasi sesi dan request awal.
- Durasi request yang terekam pada uji berhasil: login sekitar 5,8 detik, pemeriksaan sesi 2,2 detik, versi 1,7 detik, dan dashboard 6,5 detik.
- Ping GET Apps Script merespons sekitar 2–4 detik. Ini tidak membuktikan fair usage sebagai penyebab.

2. Perubahan
- Login diberi batas tunggu 60 detik; jika lewat, tombol kembali aktif dan pengguna mendapat pesan yang meminta mencoba lagi.
- Verifikasi sesi saat startup dibatasi 30 detik. Selama pemeriksaan, halaman menampilkan status; jika gagal, halaman menampilkan pesan dan tombol `Coba lagi`.
- Pengecekan versi dan maintenance dibatasi masing-masing 15 detik.
- Request dashboard dibatasi 45 detik dan menampilkan pesan kegagalan dengan opsi coba lagi, bukan indikator loading tanpa akhir.
- `apiCall` tidak diberi timeout global agar request lain yang memang lama, termasuk PDF, tidak terpotong.

3. Validasi
- Sintaks `app.js`, skrip inline `index.html`, dan skrip `pages/dashboard.html` lulus pemeriksaan Node.js.
- Mock membuktikan timeout menghasilkan error UI yang eksplisit dan request tanpa timeout eksplisit tetap mengikuti perilaku lama.
- Login nyata berhasil dan konten dashboard tampil setelah request backend selesai.

4. Langkah Berikutnya
1. Deploy `app.js`, `index.html`, dan `pages/dashboard.html`.
2. Jika backend lambat lagi, pastikan UI pulih dengan pesan timeout dan tombol coba lagi.
===== AKHIR KONTEN CHECKPOINT #18 =====