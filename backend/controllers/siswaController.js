const db = require('../db');

function getId(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        res.status(400).json({ message: 'ID siswa harus berupa angka positif' });
        return null;
    }
    return id;
}

function isValidDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const [year, month, day] = value.split('-').map(Number);
    if (year < 1000) return false;
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year
        && date.getUTCMonth() === month - 1
        && date.getUTCDate() === day;
}

function getSiswaInput(req, res) {
    const kode_siswa = typeof req.body?.kode_siswa === 'string' ? req.body.kode_siswa.trim() : '';
    const nama_siswa = typeof req.body?.nama_siswa === 'string' ? req.body.nama_siswa.trim() : '';
    const alamat = typeof req.body?.alamat === 'string' ? req.body.alamat.trim() : '';
    const tgl_lahir = req.body?.tgl_lahir;
    const jurusan_siswa = typeof req.body?.jurusan_siswa === 'string'
        ? req.body.jurusan_siswa.trim()
        : '';

    if (!kode_siswa || !nama_siswa || !alamat || !tgl_lahir || !jurusan_siswa) {
        res.status(400).json({ message: 'Kode siswa, nama, alamat, tanggal lahir, dan jurusan wajib diisi' });
        return null;
    }
    if (kode_siswa.length > 20 || nama_siswa.length > 100 || jurusan_siswa.length > 100) {
        res.status(400).json({ message: 'Kode siswa maksimal 20 karakter; nama dan jurusan maksimal 100 karakter' });
        return null;
    }
    if (!isValidDate(tgl_lahir)) {
        res.status(400).json({ message: 'Tanggal lahir harus menggunakan format YYYY-MM-DD yang valid' });
        return null;
    }

    return { kode_siswa, nama_siswa, alamat, tgl_lahir, jurusan_siswa };
}

exports.createSiswa = (req, res) => {
    const siswa = getSiswaInput(req, res);
    if (!siswa) return;

    db.query(
        'INSERT INTO siswa (kode_siswa, nama_siswa, alamat, tgl_lahir, jurusan_siswa) VALUES (?, ?, ?, ?, ?)',
        [siswa.kode_siswa, siswa.nama_siswa, siswa.alamat, siswa.tgl_lahir, siswa.jurusan_siswa],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Siswa berhasil ditambahkan', id: result.insertId });
        }
    );
};

exports.getAllSiswa = (req, res) => {
    db.query('SELECT id, kode_siswa, nama_siswa, alamat, tgl_lahir, jurusan_siswa FROM siswa ORDER BY id', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result);
    });
};

exports.getSiswaById = (req, res) => {
    const id = getId(req, res);
    if (id === null) return;

    db.query('SELECT id, kode_siswa, nama_siswa, alamat, tgl_lahir, jurusan_siswa FROM siswa WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: 'Siswa tidak ditemukan' });
        res.json(result[0]);
    });
};

exports.updateSiswa = (req, res) => {
    const id = getId(req, res);
    if (id === null) return;

    const siswa = getSiswaInput(req, res);
    if (!siswa) return;

    db.query(
        'UPDATE siswa SET kode_siswa = ?, nama_siswa = ?, alamat = ?, tgl_lahir = ?, jurusan_siswa = ? WHERE id = ?',
        [siswa.kode_siswa, siswa.nama_siswa, siswa.alamat, siswa.tgl_lahir, siswa.jurusan_siswa, id],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            if (result.affectedRows > 0) {
                return res.json({ message: 'Siswa berhasil diperbarui' });
            }

            // MySQL reports 0 affected rows when the submitted values are unchanged.
            db.query('SELECT id FROM siswa WHERE id = ?', [id], (selectErr, rows) => {
                if (selectErr) return res.status(500).json({ error: selectErr.message });
                if (rows.length === 0) return res.status(404).json({ message: 'Siswa tidak ditemukan' });
                res.json({ message: 'Siswa berhasil diperbarui' });
            });
        }
    );
};

exports.deleteSiswa = (req, res) => {
    const id = getId(req, res);
    if (id === null) return;

    db.query('DELETE FROM siswa WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Siswa tidak ditemukan' });
        res.json({ message: 'Siswa berhasil dihapus' });
    });
};
