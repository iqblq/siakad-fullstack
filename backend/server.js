const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const siswaRoutes = require('./routes/siswaRoutes');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes utama
app.use('/api/siswa', siswaRoutes);

const PORT = 3000;
db.connect((err) => {
    if (err) {
        console.error('Gagal terhubung ke database:', err.message);
        process.exit(1);
    }

    console.log('Koneksi database berhasil');
    app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
    });
});
