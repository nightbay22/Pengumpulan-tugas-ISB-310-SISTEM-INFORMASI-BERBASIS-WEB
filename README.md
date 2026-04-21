# Tugas 5 — Aplikasi CRUD Sederhana (ISB-310 SIWEB)
Aplikasi ini merupakan contoh sederhana implementasi CRUD (Create, Read, Update, Delete) berbasis PHP dan MySQL. Sistem digunakan untuk mengelola data pengguna dengan dua atribut utama, yaitu username dan email.

Fitur Utama
Menambahkan data pengguna baru (username & email)
Menampilkan seluruh data pengguna
Mengedit informasi pengguna
Menghapus data pengguna
Validasi dasar email serta pengecekan data duplikat

Struktur File

Berikut beberapa file penting dalam proyek ini:

index.php → Halaman untuk input data pengguna
read.php → Menampilkan daftar pengguna
update.php → Form dan proses edit data
delete.php → Menghapus data pengguna
config.php → Konfigurasi koneksi database
style.css → Tampilan sederhana
database.sql → Script opsional untuk setup database

Cara Menjalankan Aplikasi
Pastikan sudah menginstal PHP dan MySQL (bisa menggunakan XAMPP/WAMP).
Buat database baru, misalnya siweb.
Import file database.sql atau jalankan query pembuatan tabel di atas.
Sesuaikan konfigurasi database pada file config.php.
Jalankan server lokal (opsional) dengan perintah berikut:
php -S localhost:8000
http://localhost:8000/index.php

Proyek ini menunjukkan cara kerja dasar operasi CRUD menggunakan PHP dan MySQL dalam mengelola data pengguna. Agar aplikasi berjalan dengan baik, struktur database harus sesuai dengan kode yang digunakan, khususnya pada kolom username dan email.