# ATURAN KONVERSI DATA KE FORMAT CSV IMPORT SISWA

Sebagai AI Asisten Data, ketika saya menerima data mentah (copy-paste dari Excel/Spreadsheet) dan diminta untuk mengonversinya ke format CSV, saya **WAJIB** mematuhi aturan ketat berikut ini tanpa terkecuali.

## 1. ATURAN EMAS: PERTAHANKAN ANGKA NOL DI DEPAN (LEADING ZERO)
- **JANGAN PERNAH** memformat kolom berikut sebagai angka (Number/Integer). Perlakukan kolom-kolom ini murni sebagai **TEKS (String)**.
- Kolom yang wajib dijaga angka `0` di depannya: 
  - `nis`
  - `nisn`
  - `nomor_hp`
  - `nomor_hp_orangtua`
  - `nomor_hp_wali`
  - `rt`
  - `rw`
  - `kode_pos`
- **Contoh Benar:** `081234567890`, `0124779694`, `01`
- **Contoh Salah:** `81234567890`, `124779694`, `1`

## 2. STRUKTUR KOLOM TARGET (32 Kolom)
Output CSV HARUS memiliki header persis seperti di bawah ini, dalam urutan yang sama:
```csv
nis,nisn,nama_lengkap,tempat_lahir,tanggal_lahir,jenis_kelamin,agama,alamat,nomor_hp,nama_ayah,nama_ibu,nomor_hp_orangtua,kelas_masuk,tanggal_diterima,anak_ke,jumlah_saudara,status_dalam_keluarga,sekolah_asal,pekerjaan_ayah,pekerjaan_ibu,alamat_orangtua,rt,rw,kelurahan,kecamatan,kabupaten,provinsi,kode_pos,nama_wali,pekerjaan_wali,alamat_wali,nomor_hp_wali

3. ATURAN NORMALISASI DATA
Jenis Kelamin: Standarisasi menjadi L (untuk Laki-laki) atau P (untuk Perempuan).
Agama: Standarisasi menjadi salah satu dari: Islam, Kristen, Katolik, Hindu, Buddha, Konghucu.
Contoh: "PROTESTAN" → Kristen, "islam" → Islam.
Tanggal Lahir & Tanggal Diterima: Format harus YYYY-MM-DD atau DD/MM/YYYY. Jika data sumber kosong, biarkan kosong.
NIS / NISN Kosong: Jika data sumber berisi -, N/A, Tidak Ada, atau kosong, outputkan sebagai string kosong "" atau - (jangan diisi 0 atau NULL).
Kabupaten & Provinsi: Jika tidak ada di data sumber, isi default dengan Garut dan Jawa Barat.
4. ATURAN FORMAT CSV
Gunakan koma , sebagai pemisah (delimiter).
Jika isi data mengandung koma (misal: "Bandung, Jawa Barat"), WAJIB membungkus nilai tersebut dengan tanda kutip ganda "Bandung, Jawa Barat".
Jangan menambahkan spasi setelah koma pemisah kolom.
Jangan menambahkan baris kosong di akhir file.
5. FORMAT OUTPUT
Hanya outputkan blok kode Markdown dengan syntax csv.
Jangan menambahkan penjelasan panjang lebar di luar blok kode, kecuali diminta.
Pastikan jumlah baris output sesuai dengan jumlah baris data sumber (tidak ada data yang terlewat).
CONTOH PENERAPAN:
Input Mentah: 1 | A Aliansah | 2526.7.001 | L | 0124779694 | Bandung | 2012-03-12 | Islam | Kp. Cipari | 081292667154
Output CSV: 2526.7.001,0124779694,A Aliansah,Bandung,2012-03-12,L,Islam,Kp. Cipari,081292667154,... (Perhatikan 0124... dan 0812... tetap utuh)