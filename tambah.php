<?php
require_once __DIR__ . '/fungsi.php';
metode('POST');
$nilai = validasiPetani(inputJson());
try {
    $db = koneksi();
    $stmt = $db->prepare('INSERT INTO petani (kode, nama, alamat, luas) VALUES (?, ?, ?, ?)');
    $stmt->execute($nilai);
    respons(['success' => true, 'message' => 'Data petani berhasil ditambahkan.'], 201);
} catch (PDOException $e) {
    gagalDatabase($e);
}
