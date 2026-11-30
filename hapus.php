<?php
require_once __DIR__ . '/fungsi.php';
metode('POST');
$id = validasiId(inputJson());
try {
    $db = koneksi();
    $stmt = $db->prepare('DELETE FROM petani WHERE id = ?');
    $stmt->execute([$id]);
    if ($stmt->rowCount() === 0) {
        respons(['success' => false, 'message' => 'Data petani tidak ditemukan.'], 404);
    }
    respons(['success' => true, 'message' => 'Data petani berhasil dihapus.']);
} catch (PDOException $e) {
    gagalDatabase($e);
}
