-- Database latihan Sistem Informasi Petani Kopi Giri Mekar.
-- Data contoh, bukan data petani sebenarnya.
CREATE DATABASE IF NOT EXISTS giri_mekar CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE giri_mekar;

CREATE TABLE IF NOT EXISTS petani (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    kode VARCHAR(30) NOT NULL UNIQUE,
    nama VARCHAR(100) NOT NULL,
    alamat VARCHAR(255) NOT NULL,
    luas DECIMAL(8,2) UNSIGNED NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS panen (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    petani_id INT UNSIGNED NOT NULL,
    periode DATE NOT NULL,
    hasil_kg DECIMAL(10,2) UNSIGNED NOT NULL,
    UNIQUE KEY unik_periode (petani_id, periode),
    CONSTRAINT fk_panen_petani FOREIGN KEY (petani_id) REFERENCES petani(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Sampel agar tabel dan grafik dapat langsung dilihat setelah impor.
INSERT IGNORE INTO petani (kode, nama, alamat, luas) VALUES
('PT001', 'Budi Santoso', 'Dusun Contoh 1', 1.50),
('PT002', 'Siti Aminah', 'Dusun Contoh 2', 2.25),
('PT003', 'Agus Setiawan', 'Dusun Contoh 3', 1.00);

INSERT IGNORE INTO panen (petani_id, periode, hasil_kg)
SELECT id, '2026-10-01', 320.00 FROM petani WHERE kode = 'PT001';
INSERT IGNORE INTO panen (petani_id, periode, hasil_kg)
SELECT id, '2026-10-01', 480.00 FROM petani WHERE kode = 'PT002';
INSERT IGNORE INTO panen (petani_id, periode, hasil_kg)
SELECT id, '2026-10-01', 210.00 FROM petani WHERE kode = 'PT003';
