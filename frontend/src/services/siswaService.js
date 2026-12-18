import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/siswa';
const LOCAL_STORAGE_KEY = 'siakad_demo_siswa_v1';
const PREFERENCE_KEY = 'siakad_mode_preference';

const INITIAL_DEMO_DATA = [
  {
    id: 1,
    kode_siswa: 'SIS-2024-001',
    nama_siswa: 'Muhammad Rayhan Pratama',
    alamat: 'Jl. Merdeka No. 45, Bandung, Jawa Barat',
    tgl_lahir: '2004-05-12',
    jurusan_siswa: 'Rekayasa Perangkat Lunak',
  },
  {
    id: 2,
    kode_siswa: 'SIS-2024-002',
    nama_siswa: 'Siti Nurhaliza',
    alamat: 'Jl. Sudirman No. 12, Jakarta Selatan',
    tgl_lahir: '2005-08-20',
    jurusan_siswa: 'Teknik Komputer & Jaringan',
  },
  {
    id: 3,
    kode_siswa: 'SIS-2024-003',
    nama_siswa: 'Dimas Aditya Nugraha',
    alamat: 'Jl. Diponegoro No. 88, Yogyakarta',
    tgl_lahir: '2004-11-03',
    jurusan_siswa: 'Rekayasa Perangkat Lunak',
  },
  {
    id: 4,
    kode_siswa: 'SIS-2024-004',
    nama_siswa: 'Anindya Putri Rahayu',
    alamat: 'Jl. Pahlawan No. 23, Surabaya, Jawa Timur',
    tgl_lahir: '2005-02-17',
    jurusan_siswa: 'Desain Komunikasi Visual',
  },
  {
    id: 5,
    kode_siswa: 'SIS-2024-005',
    nama_siswa: 'Fajar Hidayatullah',
    alamat: 'Jl. Gajah Mada No. 101, Semarang, Jawa Tengah',
    tgl_lahir: '2003-09-29',
    jurusan_siswa: 'Sistem Informasi',
  },
  {
    id: 6,
    kode_siswa: 'SIS-2024-006',
    nama_siswa: 'Nabila Eka Safitri',
    alamat: 'Jl. Ahmad Yani No. 15, Malang, Jawa Timur',
    tgl_lahir: '2005-06-14',
    jurusan_siswa: 'Multimedia & Animasi',
  },
  {
    id: 7,
    kode_siswa: 'SIS-2024-007',
    nama_siswa: 'Rizky Bagus Saputra',
    alamat: 'Jl. Veteran No. 7, Surakarta, Jawa Tengah',
    tgl_lahir: '2004-03-22',
    jurusan_siswa: 'Rekayasa Perangkat Lunak',
  },
  {
    id: 8,
    kode_siswa: 'SIS-2024-008',
    nama_siswa: 'Zahra Aulia Maharani',
    alamat: 'Jl. Pajajaran No. 34, Bogor, Jawa Barat',
    tgl_lahir: '2005-12-05',
    jurusan_siswa: 'Administrasi Perkantoran Digital',
  },
];

export const JURUSAN_OPTIONS = [
  'Rekayasa Perangkat Lunak',
  'Teknik Komputer & Jaringan',
  'Desain Komunikasi Visual',
  'Sistem Informasi',
  'Multimedia & Animasi',
  'Administrasi Perkantoran Digital',
];

function getLocalData() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_DATA));
      return INITIAL_DEMO_DATA;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_DEMO_DATA;
  } catch (e) {
    return INITIAL_DEMO_DATA;
  }
}

function setLocalData(data) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Gagal menyimpan ke localStorage:', e);
  }
}

export const siswaService = {
  getPreference() {
    return localStorage.getItem(PREFERENCE_KEY) || 'auto'; // 'auto' | 'api' | 'demo'
  },

  setPreference(mode) {
    localStorage.setItem(PREFERENCE_KEY, mode);
  },

  async checkBackendOnline() {
    try {
      const response = await axios.get(API_BASE_URL, {
        headers: { Accept: 'application/json' },
        timeout: 1800,
      });
      return { online: true, data: response.data };
    } catch (err) {
      return { online: false, error: err.message };
    }
  },

  async getAll(forceDemo = false) {
    if (!forceDemo) {
      try {
        const response = await axios.get(API_BASE_URL, {
          headers: { Accept: 'application/json' },
          timeout: 2000,
        });
        return { data: response.data, isDemo: false };
      } catch (err) {
        // Fallback smoothly to demo data
      }
    }
    return { data: getLocalData(), isDemo: true };
  },

  async getById(id, isDemo = false) {
    if (!isDemo) {
      try {
        const response = await axios.get(`${API_BASE_URL}/${id}`, {
          headers: { Accept: 'application/json' },
          timeout: 2000,
        });
        return { data: response.data, isDemo: false };
      } catch (err) {
        // Fallback
      }
    }
    const list = getLocalData();
    const item = list.find((s) => String(s.id) === String(id));
    if (!item) throw new Error('Siswa tidak ditemukan');
    return { data: item, isDemo: true };
  },

  async create(payload, isDemo = false) {
    if (!isDemo) {
      try {
        const response = await axios.post(API_BASE_URL, payload, { timeout: 2500 });
        return { success: true, message: response.data?.message || 'Siswa berhasil ditambahkan', isDemo: false };
      } catch (err) {
        // If real backend errored specifically with validation, throw the error
        if (err.response?.data?.message) {
          throw new Error(err.response.data.message);
        }
        // If connection failed, proceed to local storage so action still succeeds
      }
    }

    const list = getLocalData();
    const newId = list.length > 0 ? Math.max(...list.map((s) => Number(s.id) || 0)) + 1 : 1;
    const newItem = {
      id: newId,
      kode_siswa: payload.kode_siswa.trim(),
      nama_siswa: payload.nama_siswa.trim(),
      alamat: payload.alamat.trim(),
      tgl_lahir: payload.tgl_lahir,
      jurusan_siswa: payload.jurusan_siswa.trim(),
    };
    list.unshift(newItem);
    setLocalData(list);
    return { success: true, message: 'Siswa berhasil ditambahkan (Demo Storage)', isDemo: true };
  },

  async update(id, payload, isDemo = false) {
    if (!isDemo) {
      try {
        const response = await axios.put(`${API_BASE_URL}/${id}`, payload, { timeout: 2500 });
        return { success: true, message: response.data?.message || 'Data siswa berhasil diperbarui', isDemo: false };
      } catch (err) {
        if (err.response?.data?.message) {
          throw new Error(err.response.data.message);
        }
      }
    }

    const list = getLocalData();
    const index = list.findIndex((s) => String(s.id) === String(id));
    if (index === -1) throw new Error('Data siswa tidak ditemukan');
    list[index] = {
      ...list[index],
      kode_siswa: payload.kode_siswa.trim(),
      nama_siswa: payload.nama_siswa.trim(),
      alamat: payload.alamat.trim(),
      tgl_lahir: payload.tgl_lahir,
      jurusan_siswa: payload.jurusan_siswa.trim(),
    };
    setLocalData(list);
    return { success: true, message: 'Data siswa berhasil diperbarui (Demo Storage)', isDemo: true };
  },

  async delete(id, isDemo = false) {
    if (!isDemo) {
      try {
        const response = await axios.delete(`${API_BASE_URL}/${id}`, { timeout: 2500 });
        return { success: true, message: response.data?.message || 'Siswa berhasil dihapus', isDemo: false };
      } catch (err) {
        if (err.response?.data?.message) {
          throw new Error(err.response.data.message);
        }
      }
    }

    const list = getLocalData();
    const filtered = list.filter((s) => String(s.id) !== String(id));
    setLocalData(filtered);
    return { success: true, message: 'Siswa berhasil dihapus (Demo Storage)', isDemo: true };
  },

  resetDemoData() {
    setLocalData(INITIAL_DEMO_DATA);
    return INITIAL_DEMO_DATA;
  },

  exportToCSV(data) {
    if (!data || !data.length) return false;
    const headers = ['ID', 'Kode Siswa', 'Nama Siswa', 'Alamat', 'Tanggal Lahir', 'Jurusan'];
    const rows = data.map((s) => [
      s.id,
      `"${(s.kode_siswa || '').replace(/"/g, '""')}"`,
      `"${(s.nama_siswa || '').replace(/"/g, '""')}"`,
      `"${(s.alamat || '').replace(/"/g, '""')}"`,
      s.tgl_lahir,
      `"${(s.jurusan_siswa || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const dateStr = new Date().toISOString().slice(0, 10);
    link.setAttribute('download', `data_siswa_siakad_${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  },

  exportToJSON(data) {
    if (!data || !data.length) return false;
    const jsonStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', jsonStr);
    const dateStr = new Date().toISOString().slice(0, 10);
    link.setAttribute('download', `data_siswa_siakad_${dateStr}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  },
};
