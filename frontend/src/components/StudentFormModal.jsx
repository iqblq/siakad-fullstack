import React, { useState, useEffect } from 'react';
import { JURUSAN_OPTIONS } from '../services/siswaService';

const StudentFormModal = ({ isOpen, onClose, initialData = null, onSave }) => {
  const isEdit = Boolean(initialData?.id);
  const [form, setForm] = useState({
    kode_siswa: '',
    nama_siswa: '',
    alamat: '',
    tgl_lahir: '',
    jurusan_siswa: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        kode_siswa: initialData.kode_siswa || '',
        nama_siswa: initialData.nama_siswa || '',
        alamat: initialData.alamat || '',
        tgl_lahir: initialData.tgl_lahir || '',
        jurusan_siswa: initialData.jurusan_siswa || '',
      });
    } else {
      setForm({
        kode_siswa: '',
        nama_siswa: '',
        alamat: '',
        tgl_lahir: '',
        jurusan_siswa: '',
      });
    }
    setError('');
  }, [initialData, isOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!form.kode_siswa.trim()) {
      setError('Kode siswa wajib diisi');
      return;
    }
    if (!form.nama_siswa.trim()) {
      setError('Nama siswa wajib diisi');
      return;
    }
    if (!form.alamat.trim()) {
      setError('Alamat wajib diisi');
      return;
    }
    if (!form.tgl_lahir) {
      setError('Tanggal lahir wajib diisi');
      return;
    }
    if (!form.jurusan_siswa.trim()) {
      setError('Jurusan wajib dipilih atau diisi');
      return;
    }

    setLoading(true);
    try {
      await onSave({
        ...form,
        id: initialData?.id,
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat menyimpan data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="w-full max-w-lg rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/5 animate-in zoom-in-95 duration-150 overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {isEdit ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEdit ? 'Perbarui informasi siswa terdaftar' : 'Masukkan rincian data siswa baru ke sistem'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 transition"
            aria-label="Tutup form"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
            {error && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-rose-700 flex items-start gap-2">
                <svg className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Kode Siswa */}
            <div>
              <label htmlFor="modal_kode_siswa" className="block font-medium text-slate-700 mb-1">
                Kode Siswa <span className="text-rose-500">*</span>
              </label>
              <input
                id="modal_kode_siswa"
                type="text"
                maxLength="20"
                placeholder="Contoh: SIS-2024-009"
                value={form.kode_siswa}
                onChange={(e) => setForm({ ...form, kode_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Maksimal 20 karakter, unik per siswa</span>
            </div>

            {/* Nama Siswa */}
            <div>
              <label htmlFor="modal_nama_siswa" className="block font-medium text-slate-700 mb-1">
                Nama Lengkap Siswa <span className="text-rose-500">*</span>
              </label>
              <input
                id="modal_nama_siswa"
                type="text"
                maxLength="100"
                placeholder="Masukkan nama lengkap siswa"
                value={form.nama_siswa}
                onChange={(e) => setForm({ ...form, nama_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>

            {/* Jurusan (Select / Custom Datalist) */}
            <div>
              <label htmlFor="modal_jurusan_siswa" className="block font-medium text-slate-700 mb-1">
                Jurusan / Program Keahlian <span className="text-rose-500">*</span>
              </label>
              <input
                id="modal_jurusan_siswa"
                type="text"
                list="jurusan-list"
                maxLength="100"
                placeholder="Pilih atau ketik nama jurusan"
                value={form.jurusan_siswa}
                onChange={(e) => setForm({ ...form, jurusan_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
              <datalist id="jurusan-list">
                {JURUSAN_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} />
                ))}
              </datalist>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {JURUSAN_OPTIONS.slice(0, 3).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setForm({ ...form, jurusan_siswa: opt })}
                    className="rounded bg-slate-100 hover:bg-slate-200 px-2 py-0.5 text-[10px] text-slate-600 transition"
                  >
                    + {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Tanggal Lahir */}
            <div>
              <label htmlFor="modal_tgl_lahir" className="block font-medium text-slate-700 mb-1">
                Tanggal Lahir <span className="text-rose-500">*</span>
              </label>
              <input
                id="modal_tgl_lahir"
                type="date"
                value={form.tgl_lahir}
                onChange={(e) => setForm({ ...form, tgl_lahir: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>

            {/* Alamat */}
            <div>
              <label htmlFor="modal_alamat" className="block font-medium text-slate-700 mb-1">
                Alamat Tempat Tinggal <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="modal_alamat"
                rows="3"
                placeholder="Alamat lengkap (nama jalan, kota, provinsi)"
                value={form.alamat}
                onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 bg-slate-50/70 px-6 py-3.5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition disabled:opacity-60 flex items-center gap-1.5 shadow-sm"
            >
              {loading && (
                <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              )}
              <span>{loading ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Siswa'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentFormModal;
