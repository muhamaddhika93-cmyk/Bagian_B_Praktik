<?php
require_once __DIR__ . '/fungsi.php';
metode('GET');
$cari = isset($_GET['q']) && is_string($_GET['q']) ? trim($_GET['q']) : '';
try {
    $db = koneksi();
    // Pencarian nama dilakukan langsung pada database.
    $sql = 'SELECT id, kode, nama, alamat, luas FROM petani';
    if ($cari !== '') {
        $stmt = $db->prepare($sql . " WHERE nama LIKE ? ESCAPE '!' ORDER BY id");
        $kata = str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $cari);
        $stmt->execute(['%' . $kata . '%']);
    } else {
        $stmt = $db->query($sql . ' ORDER BY id');
    }
    $petani = $stmt->fetchAll();
    // Grafik dan ringkasan menampilkan semua data, tidak terbatas hasil pencarian.
    $lahan = $db->query('SELECT nama, luas FROM petani ORDER BY id')->fetchAll();
    $panen = $db->query('SELECT p.id AS petani_id, p.nama, h.periode, h.hasil_kg FROM panen h JOIN petani p ON p.id = h.petani_id ORDER BY h.periode DESC, h.id')->fetchAll();
    respons(['success' => true, 'petani' => $petani, 'lahan' => $lahan, 'panen' => $panen]);
} catch (PDOException $e) {
    gagalDatabase($e);
}
