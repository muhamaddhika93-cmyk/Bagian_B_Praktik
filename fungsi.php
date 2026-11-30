<?php
require_once __DIR__ . '/koneksi.php';

function respons($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function metode($method) {
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        header('Allow: ' . $method);
        respons(['success' => false, 'message' => 'Metode permintaan tidak sesuai.'], 405);
    }
}

function inputJson() {
    $data = json_decode(file_get_contents('php://input'), true);
    if (!is_array($data)) {
        respons(['success' => false, 'message' => 'Data tidak valid.'], 400);
    }
    return $data;
}

function validasiPetani($data) {
    $nama = is_string($data['nama'] ?? null) ? trim($data['nama']) : '';
    $kode = is_string($data['kode'] ?? null) ? trim($data['kode']) : '';
    $alamat = is_string($data['alamat'] ?? null) ? trim($data['alamat']) : '';
    $luas = $data['luas'] ?? null;
    if ($nama === '' || $kode === '') {
        respons(['success' => false, 'message' => 'Nama petani dan ID petani tidak boleh kosong.'], 422);
    }
    if ($alamat === '') {
        respons(['success' => false, 'message' => 'Alamat harus diisi.'], 422);
    }
    if (!preg_match('/^.{1,100}$/us', $nama) || !preg_match('/^.{1,30}$/us', $kode) || !preg_match('/^.{1,255}$/us', $alamat)) {
        respons(['success' => false, 'message' => 'Panjang nama, ID atau alamat melebihi batas.'], 422);
    }
    if (!is_numeric($luas) || !is_finite((float)$luas) || (float)$luas < 0.01 || (float)$luas > 999999.99 || abs((float)$luas - round((float)$luas, 2)) > 0.000001) {
        respons(['success' => false, 'message' => 'Luas lahan harus 0,01–999999,99 ha, maksimal dua angka desimal.'], 422);
    }
    return [$kode, $nama, $alamat, number_format((float)$luas, 2, '.', '')];
}

function validasiId($data) {
    $id = filter_var($data['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    if ($id === false || $id === null) {
        respons(['success' => false, 'message' => 'ID data tidak valid.'], 422);
    }
    return $id;
}

function gagalDatabase($e) {
    // ID petani bersifat unik. Detail teknis database tidak dikirim ke browser.
    if (isset($e->errorInfo[1]) && (int)$e->errorInfo[1] === 1062) {
        respons(['success' => false, 'message' => 'ID petani sudah digunakan. Gunakan ID lain.'], 409);
    }
    error_log($e->getMessage());
    respons(['success' => false, 'message' => 'Database tidak dapat diakses. Periksa MySQL, konfigurasi koneksi, dan impor database.sql.'], 500);
}
