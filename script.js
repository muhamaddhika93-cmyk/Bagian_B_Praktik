const ambil = (id) => document.getElementById(id);
const form = ambil('form-petani');
const formatAngka = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
let daftarPetani = [];
let nomorPermintaan = 0;
let timerCari;
let sibuk = false;

function tampilPesan(teks, error = false) {
    const pesan = ambil('pesan');
    pesan.textContent = teks;
    pesan.classList.toggle('error', error);
    pesan.hidden = false;
}

async function api(url, data) {
    const opsi = data === undefined ? {} : {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    };
    const response = await fetch(url, { ...opsi, cache: 'no-store' });
    let hasil;
    try {
        hasil = await response.json();
    } catch (e) {
        throw new Error('Server tidak memberikan respons yang sesuai. Jalankan website melalui Apache XAMPP, bukan membuka file HTML langsung.');
    }
    if (!response.ok || !hasil.success) {
        throw new Error(hasil.message || 'Terjadi kesalahan pada server.');
    }
    return hasil;
}

// textContent digunakan agar data dari pengguna tidak dianggap sebagai HTML.
function sel(baris, isi) {
    const td = document.createElement('td');
    td.textContent = isi;
    baris.appendChild(td);
    return td;
}
function tabelKosong(tbody, jumlahKolom, teks) {
    const tr = document.createElement('tr');
    sel(tr, teks).colSpan = jumlahKolom;
    tbody.replaceChildren(tr);
}
function tombol(teks, kelas, aksi) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = kelas;
    btn.textContent = teks;
    btn.addEventListener('click', aksi);
    return btn;
}
function tampilPetani(data) {
    const tbody = ambil('tabel-petani');
    tbody.replaceChildren();
    if (!data.length) tabelKosong(tbody, 6, 'Data petani tidak ditemukan.');
    data.forEach((p, i) => {
        const tr = document.createElement('tr');
        sel(tr, i + 1);
        sel(tr, p.kode);
        sel(tr, p.nama);
        sel(tr, p.alamat);
        sel(tr, formatAngka.format(Number(p.luas)));
        const aksi = sel(tr, '');
        const grup = document.createElement('div');
        grup.className = 'actions';
        grup.append(tombol('Edit', 'secondary', () => mulaiEdit(p)), tombol('Hapus', 'delete', () => hapusPetani(p)));
        aksi.append(grup);
        tbody.append(tr);
    });
    ambil('jumlah-hasil').textContent = `${data.length} data petani ditampilkan.`;
}
function tampilPanen(data) {
    const tbody = ambil('tabel-panen');
    tbody.replaceChildren();
    if (!data.length) tabelKosong(tbody, 4, 'Belum ada data hasil panen.');
    data.forEach((p, i) => {
        const tr = document.createElement('tr');
        sel(tr, i + 1);
        sel(tr, p.nama);
        sel(tr, p.periode);
        sel(tr, formatAngka.format(Number(p.hasil_kg)));
        tbody.append(tr);
    });
}

// Grafik batang dibuat dengan JavaScript dan CSS, tanpa library atau internet.
function gambarGrafik(id, data, satuan) {
    const chart = ambil(id);
    chart.replaceChildren();
    if (!data.length) {
        chart.textContent = 'Belum ada data untuk ditampilkan.';
        return;
    }
    const max = Math.max(1, ...data.map(item => item.nilai));
    data.forEach(item => {
        const row = document.createElement('div');
        row.className = 'bar-row';
        const label = document.createElement('span');
        label.className = 'bar-name';
        label.textContent = item.nama;
        const track = document.createElement('div');
        track.className = 'bar-track';
        track.setAttribute('aria-hidden', 'true');
        const bar = document.createElement('div');
        bar.className = 'bar-fill';
        bar.style.width = `${item.nilai / max * 100}%`;
        track.append(bar);
        const value = document.createElement('span');
        value.className = 'bar-value';
        value.textContent = `${formatAngka.format(item.nilai)} ${satuan}`;
        row.append(label, track, value);
        chart.append(row);
    });
}
function tampilRingkasan(lahan, panen) {
    ambil('total-petani').textContent = formatAngka.format(lahan.length);
    ambil('total-lahan').textContent = formatAngka.format(lahan.reduce((sum, p) => sum + Number(p.luas), 0));
    ambil('total-panen').textContent = formatAngka.format(panen.reduce((sum, p) => sum + Number(p.hasil_kg), 0));
    gambarGrafik('grafik-lahan', lahan.map(p => ({ nama: p.nama, nilai: Number(p.luas) })), 'ha');
    const perPetani = new Map();
    panen.forEach(p => {
        const item = perPetani.get(p.petani_id) || { nama: p.nama, nilai: 0 };
        item.nilai += Number(p.hasil_kg);
        perPetani.set(p.petani_id, item);
    });
    gambarGrafik('grafik-panen', [...perPetani.values()], 'kg');
}

async function muatData() {
    const urutan = ++nomorPermintaan;
    const keyword = ambil('cari').value.trim();
    try {
        const hasil = await api(`data.php?q=${encodeURIComponent(keyword)}`);
        if (urutan !== nomorPermintaan) return true;
        daftarPetani = hasil.petani;
        tampilPetani(daftarPetani);
        tampilPanen(hasil.panen);
        tampilRingkasan(hasil.lahan, hasil.panen);
        return true;
    } catch (e) {
        if (urutan !== nomorPermintaan) return false;
        tampilPesan(e.message, true);
        if (!daftarPetani.length) {
            tabelKosong(ambil('tabel-petani'), 6, 'Data belum dapat dimuat.');
            tabelKosong(ambil('tabel-panen'), 4, 'Data belum dapat dimuat.');
        }
        return false;
    }
}
function resetForm() {
    form.reset();
    ambil('record-id').value = '';
    ambil('form-title').textContent = 'Tambah Data Petani';
    ambil('simpan').textContent = 'Simpan';
    ambil('batal').hidden = true;
}
function mulaiEdit(p) {
    if (sibuk) return;
    ambil('record-id').value = p.id;
    ambil('nama').value = p.nama;
    ambil('kode').value = p.kode;
    ambil('alamat').value = p.alamat;
    ambil('luas').value = p.luas;
    ambil('form-title').textContent = 'Edit Data Petani';
    ambil('simpan').textContent = 'Simpan Perubahan';
    ambil('batal').hidden = false;
    ambil('nama').focus();
}
function setSibuk(value) {
    sibuk = value;
    ambil('simpan').disabled = value;
    ambil('batal').disabled = value;
}
form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sibuk) return;
    const data = {
        nama: ambil('nama').value.trim(),
        kode: ambil('kode').value.trim(),
        alamat: ambil('alamat').value.trim(),
        luas: ambil('luas').value
    };
    if (!data.nama || !data.kode) {
        tampilPesan('Nama petani dan ID petani tidak boleh kosong.', true);
        ambil(!data.nama ? 'nama' : 'kode').focus();
        return;
    }
    if (!data.alamat) {
        tampilPesan('Alamat harus diisi.', true);
        ambil('alamat').focus();
        return;
    }
    if (!ambil('luas').checkValidity() || !data.luas) {
        tampilPesan('Luas lahan harus 0,01–999999,99 ha, maksimal dua angka desimal.', true);
        ambil('luas').focus();
        return;
    }
    const id = ambil('record-id').value;
    if (id) data.id = Number(id);
    setSibuk(true);
    try {
        const hasil = await api(id ? 'edit.php' : 'tambah.php', data);
        resetForm();
        ambil('cari').value = '';
        clearTimeout(timerCari);
        if (await muatData()) tampilPesan(hasil.message);
        else tampilPesan(hasil.message + ' Namun tampilan belum dapat dimuat ulang.', true);
    } catch (e) {
        tampilPesan(e.message, true);
    } finally {
        setSibuk(false);
    }
});
async function hapusPetani(p) {
    if (sibuk) return;
    if (!confirm(`Hapus data ${p.nama}? Data panen miliknya juga akan dihapus.`)) return;
    setSibuk(true);
    try {
        const hasil = await api('hapus.php', { id: Number(p.id) });
        if (ambil('record-id').value === String(p.id)) resetForm();
        if (await muatData()) tampilPesan(hasil.message);
        else tampilPesan(hasil.message + ' Namun tampilan belum dapat dimuat ulang.', true);
    } catch (e) {
        tampilPesan(e.message, true);
    } finally {
        setSibuk(false);
    }
}
ambil('batal').addEventListener('click', resetForm);
ambil('cari').addEventListener('input', () => {
    clearTimeout(timerCari);
    timerCari = setTimeout(muatData, 200);
});
muatData();
