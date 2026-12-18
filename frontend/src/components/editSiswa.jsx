import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { siswaService, JURUSAN_OPTIONS } from '../services/siswaService';

const EditSiswa = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kode_siswa: '',
    nama_siswa: '',
    alamat: '',
    tgl_lahir: '',
    jurusan_siswa: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchStudent = async () => {
      setLoading(true);
      try {
        const res = await siswaService.getById(id);
        if (isMounted && res.data) {
          setForm({
            kode_siswa: res.data.kode_siswa || '',
            nama_siswa: res.data.nama_siswa || '',
            alamat: res.data.alamat || '',
            tgl_lahir: res.data.tgl_lahir || '',
            jurusan_siswa: res.data.jurusan_siswa || '',
          });
        }
      } catch (err) {
        if (isMounted) setError(err.message || 'Gagal memuat data siswa');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchStudent();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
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
      setError('Alamat lengkap wajib diisi');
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

    setSaving(true);
    try {
      await siswaService.update(id, form);
      navigate('/');
    } catch (requestError) {
      setError(requestError.message || 'Gagal memperbarui data siswa');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <svg className="h-8 w-8 animate-spin text-slate-500" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
        <p className="mt-3 text-xs font-medium text-slate-500">Memuat data siswa...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-8 px-4 sm:px-6">
      <div className="mx-auto max-w-2xl">
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Kembali ke Data Siswa</span>
          </Link>
          <span className="text-xs text-slate-400 font-mono">ID: #{id}</span>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="border-b border-slate-100 pb-5 mb-6">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Pembaruan Data</span>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 mt-1">Edit Data Siswa</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbarui rincian informasi akademik siswa di sistem.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 text-xs">
            {error && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-rose-700 flex items-start gap-2.5">
                <svg className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Kode Siswa */}
            <div>
              <label htmlFor="edit_kode_siswa" className="block font-medium text-slate-700 mb-1.5">
                Kode Siswa <span className="text-rose-500">*</span>
              </label>
              <input
                id="edit_kode_siswa"
                type="text"
                maxLength="20"
                value={form.kode_siswa}
                onChange={(e) => setForm({ ...form, kode_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs font-mono text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>

            {/* Nama Siswa */}
            <div>
              <label htmlFor="edit_nama_siswa" className="block font-medium text-slate-700 mb-1.5">
                Nama Lengkap Siswa <span className="text-rose-500">*</span>
              </label>
              <input
                id="edit_nama_siswa"
                type="text"
                maxLength="100"
                value={form.nama_siswa}
                onChange={(e) => setForm({ ...form, nama_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>

            {/* Jurusan */}
            <div>
              <label htmlFor="edit_jurusan_siswa" className="block font-medium text-slate-700 mb-1.5">
                Program Keahlian / Jurusan <span className="text-rose-500">*</span>
              </label>
              <input
                id="edit_jurusan_siswa"
                type="text"
                list="edit-jurusan-list"
                maxLength="100"
                value={form.jurusan_siswa}
                onChange={(e) => setForm({ ...form, jurusan_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
              <datalist id="edit-jurusan-list">
                {JURUSAN_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} />
                ))}
              </datalist>
            </div>

            {/* Tanggal Lahir */}
            <div>
              <label htmlFor="edit_tgl_lahir" className="block font-medium text-slate-700 mb-1.5">
                Tanggal Lahir <span className="text-rose-500">*</span>
              </label>
              <input
                id="edit_tgl_lahir"
                type="date"
                value={form.tgl_lahir}
                onChange={(e) => setForm({ ...form, tgl_lahir: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>

            {/* Alamat */}
            <div>
              <label htmlFor="edit_alamat" className="block font-medium text-slate-700 mb-1.5">
                Alamat Tempat Tinggal <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="edit_alamat"
                rows="3"
                value={form.alamat}
                onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <Link
                to="/"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                Batal
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition disabled:opacity-60 flex items-center gap-2 shadow-sm"
              >
                {saving && (
                  <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                )}
                <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditSiswa;
