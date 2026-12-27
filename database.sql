-- Membuat database jika belum ada
CREATE DATABASE IF NOT EXISTS db_tugas_kuliah;

-- Memilih database yang akan digunakan
USE db_tugas_kuliah;

-- Membuat tabel tugas dengan 3 kolom utama: judul_tugas, mata_kuliah, dan status
CREATE TABLE IF NOT EXISTS tugas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul_tugas VARCHAR(150) NOT NULL,
    mata_kuliah VARCHAR(100) NOT NULL,
    status ENUM('Belum', 'Selesai') DEFAULT 'Belum'
);
