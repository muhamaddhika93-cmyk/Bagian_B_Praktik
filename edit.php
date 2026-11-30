<?php
require_once __DIR__ . '/fungsi.php';
metode('POST');
$data = inputJson();
$id = validasiId($data);
$nilai = validasiPetani($data);
try {
    $db = koneksi();
    $stmt = $db->prepare('UPDATE petani SET kode = ?, nama = ?, alamat = ?, luas = ? WHERE id = ?');
    $stmt->execute(array_merge($nilai, [$id]));
    if ($stmt->rowCount() === 0) {
        $cek = $db->prepare('SELECT id FROM petani WHERE id = ?');
        $cek->execute([$id]);
        if (!$cek->fetch()) {
            respons(['success' => false, 'message' => 'Data petani tidak ditemukan.'], 404);
        }
    }
    respons(['success' => true, 'message' => 'Data petani berhasil diubah.']);
} catch (PDOException $e) {
    gagalDatabase($e);
}
