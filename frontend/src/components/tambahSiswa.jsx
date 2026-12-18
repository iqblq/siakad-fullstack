import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { siswaService, JURUSAN_OPTIONS } from '../services/siswaService';

const TambahSiswa = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    kode_siswa: '',
    nama_siswa: '',
    alamat: '',
    tgl_lahir: '',
    jurusan_siswa: '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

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
      await siswaService.create(form);
      navigate('/');
    } catch (requestError) {
      setError(requestError.message || 'Gagal menambahkan data siswa');
    } finally {
      setSaving(false);
    }
  };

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
          <span className="text-xs text-slate-400 font-mono">SIAKAD Siswa</span>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="border-b border-slate-100 pb-5 mb-6">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Formulir Pendaftaran</span>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 mt-1">Tambah Siswa Baru</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Lengkapi formulir berikut dengan data akademik dan identitas siswa yang valid.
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
              <label htmlFor="kode_siswa" className="block font-medium text-slate-700 mb-1.5">
                Kode Siswa <span className="text-rose-500">*</span>
              </label>
              <input
                id="kode_siswa"
                type="text"
                maxLength="20"
                placeholder="Contoh: SIS-2024-009"
                value={form.kode_siswa}
                onChange={(e) => setForm({ ...form, kode_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs font-mono text-slate-800 placeholder-slate-400 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Nomor unik identitas siswa di sistem</span>
            </div>

            {/* Nama Siswa */}
            <div>
              <label htmlFor="nama_siswa" className="block font-medium text-slate-700 mb-1.5">
                Nama Lengkap Siswa <span className="text-rose-500">*</span>
              </label>
              <input
                id="nama_siswa"
                type="text"
                maxLength="100"
                placeholder="Contoh: Muhammad Rayhan"
                value={form.nama_siswa}
                onChange={(e) => setForm({ ...form, nama_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>

            {/* Jurusan */}
            <div>
              <label htmlFor="jurusan_siswa" className="block font-medium text-slate-700 mb-1.5">
                Program Keahlian / Jurusan <span className="text-rose-500">*</span>
              </label>
              <input
                id="jurusan_siswa"
                type="text"
                list="tambah-jurusan-list"
                maxLength="100"
                placeholder="Pilih atau ketik jurusan"
                value={form.jurusan_siswa}
                onChange={(e) => setForm({ ...form, jurusan_siswa: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
              <datalist id="tambah-jurusan-list">
                {JURUSAN_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} />
                ))}
              </datalist>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {JURUSAN_OPTIONS.map((opt) => (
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
              <label htmlFor="tgl_lahir" className="block font-medium text-slate-700 mb-1.5">
                Tanggal Lahir <span className="text-rose-500">*</span>
              </label>
              <input
                id="tgl_lahir"
                type="date"
                value={form.tgl_lahir}
                onChange={(e) => setForm({ ...form, tgl_lahir: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
                required
              />
            </div>

            {/* Alamat */}
            <div>
              <label htmlFor="alamat" className="block font-medium text-slate-700 mb-1.5">
                Alamat Tempat Tinggal <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="alamat"
                rows="3"
                placeholder="Contoh: Jl. Merdeka No. 45, Bandung"
                value={form.alamat}
                onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:border-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-800 transition"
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
                <span>{saving ? 'Menyimpan...' : 'Simpan Siswa'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TambahSiswa;
