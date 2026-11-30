SISTEM INFORMASI PETANI KOPI GIRI MEKAR
Latihan UTS Pemrograman Web 1 — Bagian B
Nama  : M Fauzi Krisna Wijaya
NIM   : 21552011461
Kelas : TIF RM 24B

Teknologi: HTML, CSS, JavaScript, PHP Native (PDO MySQL), MySQL/MariaDB.
Tidak membutuhkan framework, library grafik, atau koneksi internet.

CARA MENJALANKAN DI XAMPP
1. Ekstrak ZIP. Salin folder Bagian_B_Praktik ke folder htdocs XAMPP.
   Windows : C:\xampp\htdocs\
   macOS XAMPP native : /Applications/XAMPP/xamppfiles/htdocs/
   Jika lokasi instalasi berbeda, gunakan htdocs pada instalasi tersebut.
2. Jalankan Apache dan MySQL dari XAMPP Control Panel/Manager.
3. Buka http://localhost/phpmyadmin/ melalui browser.
4. Pilih menu Import, pilih file database.sql di dalam folder project,
   lalu klik Import/Go. Database giri_mekar dan tabel akan dibuat otomatis.
5. Buka http://localhost/Bagian_B_Praktik/ di browser.
   Jangan membuka index.html langsung dengan klik ganda atau file://.
6. Apabila port atau password MySQL berbeda, sesuaikan koneksi.php.
   Pengaturan bawaan: 127.0.0.1, port 3306, user root, password kosong.
   Jika port Apache bukan 80, tambahkan port pada URL localhost.
   Pastikan ekstensi PHP pdo_mysql aktif (umumnya bawaan XAMPP).

CARA MENGUJI
- Coba klik Simpan dengan nama dan ID kosong: harus muncul pesan validasi.
- Tambah petani menggunakan ID unik, misal PT004, nama, alamat, luas 1.25.
- Data baru harus muncul di tabel, grafik lahan, dan ringkasan.
- Cek tabel petani di phpMyAdmin. Refresh website: data harus tetap ada.
- Cari nama petani di kolom pencarian. Hasil difilter dari database.
- Klik Edit, ubah data, lalu Simpan Perubahan.
- Klik Hapus dan konfirmasi. Data terhapus dari database dan tampilan.
- Periksa grafik data panen dan grafik luas lahan.
- Perkecil ukuran jendela browser untuk melihat layout responsif.

ISI FILE
index.html   : header, navigasi, form, tabel, grafik, dan kontak.
style.css    : layout hijau-cokelat, tabel, form, grafik, media query.
script.js    : validasi, fetch API, tabel dinamis, pencarian, dan grafik.
koneksi.php  : koneksi PDO ke database.
fungsi.php   : fungsi bantu validasi dan respons JSON.
data.php     : Read dan pencarian data petani, serta data grafik/panen.
tambah.php   : Create data petani.
edit.php     : Update data petani.
hapus.php    : Delete data petani.
database.sql : struktur database dan data contoh.

CATATAN
- Nama, alamat, ID, luas lahan, dan hasil panen awal adalah data contoh,
  bukan data asli kelompok petani. Tidak ada nomor kontak yang dikarang.
- CRUD diterapkan pada data petani sesuai soal. Data panen ditampilkan
  dari tabel panen; pencatatan panen tambahan dapat dilakukan di phpMyAdmin.
- Menghapus petani juga menghapus data panen terkait (ON DELETE CASCADE).
- Grafik dan ringkasan menggunakan seluruh data, bukan hanya hasil cari.
- Aplikasi latihan lokal, tanpa login, tidak ditujukan untuk server publik.
