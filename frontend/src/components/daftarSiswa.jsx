import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Navbar from './Navbar';
import StatsCards from './StatsCards';
import SearchBar from './SearchBar';
import StudentTable from './StudentTable';
import StudentCards from './StudentCards';
import StudentDetailModal from './StudentDetailModal';
import StudentFormModal from './StudentFormModal';
import DeveloperDrawer from './DeveloperDrawer';
import ConfirmDialog from './ConfirmDialog';
import Toast from './Toast';
import { siswaService, JURUSAN_OPTIONS } from '../services/siswaService';

const DaftarSiswa = () => {
  const [students, setStudents] = useState([]);
  const [isDemo, setIsDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isCheckingBackend, setIsCheckingBackend] = useState(false);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJurusan, setSelectedJurusan] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  // Modals & Panels
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formModalState, setFormModalState] = useState({ isOpen: false, student: null });
  const [isDevDrawerOpen, setIsDevDrawerOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  // Toasts
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Fetch initial data
  const loadData = useCallback(async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const res = await siswaService.getAll();
      setStudents(res.data);
      setIsDemo(res.isDemo);
    } catch (e) {
      addToast('Gagal memuat data siswa', 'error');
    } finally {
      if (!quiet) setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Check Backend Status
  const handleCheckBackend = async () => {
    setIsCheckingBackend(true);
    const health = await siswaService.checkBackendOnline();
    setIsCheckingBackend(false);

    if (health.online) {
      setIsDemo(false);
      setStudents(health.data);
      addToast('Backend MySQL terhubung secara langsung!', 'success');
    } else {
      setIsDemo(true);
      addToast('Aplikasi berjalan dalam Mode Demo Interaktif. Semua fitur CRUD dapat dicoba.', 'info');
    }
  };

  // Reset Demo Data
  const handleResetDemo = () => {
    const data = siswaService.resetDemoData();
    setStudents(data);
    addToast('Data contoh berhasil di-reset ke nilai awal', 'info');
  };

  // Save Student (Create or Update)
  const handleSaveStudent = async (formData) => {
    if (formData.id) {
      // Update
      const res = await siswaService.update(formData.id, formData, isDemo);
      addToast(res.message, 'success');
    } else {
      // Create
      const res = await siswaService.create(formData, isDemo);
      addToast(res.message, 'success');
    }
    await loadData(true);
  };

  // Trigger Delete confirmation
  const requestDeleteStudent = (student) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Hapus Data Siswa',
      message: `Apakah Anda yakin ingin menghapus data siswa "${student.nama_siswa}" (${student.kode_siswa})? Tindakan ini tidak dapat dibatalkan.`,
      onConfirm: async () => {
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        try {
          const res = await siswaService.delete(student.id, isDemo);
          addToast(res.message, 'success');
          if (selectedStudent?.id === student.id) {
            setSelectedStudent(null);
          }
          await loadData(true);
        } catch (err) {
          addToast(err.message || 'Gagal menghapus siswa', 'error');
        }
      },
    });
  };

  // Filtered & Sorted Student List
  const filteredStudents = useMemo(() => {
    let list = [...students];

    // Filter Search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (s) =>
          (s.nama_siswa && s.nama_siswa.toLowerCase().includes(q)) ||
          (s.kode_siswa && s.kode_siswa.toLowerCase().includes(q)) ||
          (s.alamat && s.alamat.toLowerCase().includes(q)) ||
          (s.jurusan_siswa && s.jurusan_siswa.toLowerCase().includes(q))
      );
    }

    // Filter Jurusan
    if (selectedJurusan !== 'all') {
      list = list.filter((s) => s.jurusan_siswa === selectedJurusan);
    }

    // Sort
    switch (sortBy) {
      case 'name_asc':
        list.sort((a, b) => (a.nama_siswa || '').localeCompare(b.nama_siswa || ''));
        break;
      case 'name_desc':
        list.sort((a, b) => (b.nama_siswa || '').localeCompare(a.nama_siswa || ''));
        break;
      case 'code_asc':
        list.sort((a, b) => (a.kode_siswa || '').localeCompare(b.kode_siswa || ''));
        break;
      case 'birth_desc':
        list.sort((a, b) => new Date(b.tgl_lahir || 0) - new Date(a.tgl_lahir || 0));
        break;
      case 'birth_asc':
        list.sort((a, b) => new Date(a.tgl_lahir || 0) - new Date(b.tgl_lahir || 0));
        break;
      default:
        // Default order
        break;
    }

    return list;
  }, [students, searchTerm, selectedJurusan, sortBy]);

  // Exports
  const handleExportCSV = () => {
    const ok = siswaService.exportToCSV(filteredStudents);
    if (ok) addToast('File CSV berhasil diunduh', 'success');
    else addToast('Tidak ada data untuk diekspor', 'error');
  };

  const handleExportJSON = () => {
    const ok = siswaService.exportToJSON(filteredStudents);
    if (ok) addToast('File JSON berhasil diunduh', 'success');
    else addToast('Tidak ada data untuk diekspor', 'error');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedJurusan('all');
    setSortBy('default');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        isDemo={isDemo}
        isCheckingBackend={isCheckingBackend}
        onCheckBackend={handleCheckBackend}
        onResetDemo={handleResetDemo}
        onOpenDevDrawer={() => setIsDevDrawerOpen(true)}
        onOpenAddModal={() => setFormModalState({ isOpen: true, student: null })}
      />

      {/* Main Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* Offline Demo Banner (Subtle, informative, dismissible) */}
        {isDemo && (
          <div className="no-print rounded-xl border border-amber-200/90 bg-amber-50/70 p-3.5 text-xs text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-200 text-amber-800">
                <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </span>
              <div>
                <span className="font-semibold">Mode Demo Interaktif Aktif:</span> Anda dapat mencoba seluruh fitur seperti Tambah, Edit, Hapus, Pencarian, Filter, Detail Siswa, dan Ekspor Data secara langsung di browser.
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCheckBackend}
                disabled={isCheckingBackend}
                className="rounded-lg bg-amber-900/10 hover:bg-amber-900/20 px-2.5 py-1 text-xs font-semibold text-amber-900 transition"
              >
                {isCheckingBackend ? 'Mengecek...' : 'Cek Ulang Server'}
              </button>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Data Induk Siswa
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Kelola informasi siswa, identitas akademik, tanggal lahir, dan peminatan jurusan.
            </p>
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDevDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition"
            >
              <svg className="h-3.5 w-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Arsitektur & Portofolio</span>
            </button>
            <button
              type="button"
              onClick={() => setFormModalState({ isOpen: true, student: null })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 shadow-sm transition focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <span>Tambah Siswa</span>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <StatsCards data={students} />

        {/* Content Card */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-5">
          {/* Search, Filter & Action Toolbar */}
          <div className="no-print">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedJurusan={selectedJurusan}
              onJurusanChange={setSelectedJurusan}
              jurusanOptions={JURUSAN_OPTIONS}
              sortBy={sortBy}
              onSortChange={setSortBy}
              totalCount={students.length}
              filteredCount={filteredStudents.length}
              onExportCSV={handleExportCSV}
              onExportJSON={handleExportJSON}
              onPrint={handlePrint}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* Table / Cards View */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-500">
              <svg className="h-8 w-8 animate-spin text-slate-400" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              <p className="mt-3 text-xs font-medium">Memuat data siswa...</p>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <StudentTable
                students={filteredStudents}
                onSelectStudent={(s) => setSelectedStudent(s)}
                onEditStudent={(s) => setFormModalState({ isOpen: true, student: s })}
                onDeleteStudent={requestDeleteStudent}
                onResetSearch={handleResetFilters}
              />

              {/* Mobile Cards View */}
              <StudentCards
                students={filteredStudents}
                onSelectStudent={(s) => setSelectedStudent(s)}
                onEditStudent={(s) => setFormModalState({ isOpen: true, student: s })}
                onDeleteStudent={requestDeleteStudent}
              />
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="no-print mt-auto border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} SIAKAD Siswa • Portofolio Project by Ikbal</p>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <span>React 19</span>
            <span>•</span>
            <span>Node.js Express</span>
            <span>•</span>
            <span>MySQL</span>
            <span>•</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </footer>

      {/* Modals & Dialogs */}
      <StudentDetailModal
        student={selectedStudent}
        isOpen={Boolean(selectedStudent)}
        onClose={() => setSelectedStudent(null)}
        onEdit={(s) => {
          setSelectedStudent(null);
          setFormModalState({ isOpen: true, student: s });
        }}
        onDelete={requestDeleteStudent}
      />

      <StudentFormModal
        isOpen={formModalState.isOpen}
        initialData={formModalState.student}
        onClose={() => setFormModalState({ isOpen: false, student: null })}
        onSave={handleSaveStudent}
      />

      <DeveloperDrawer
        isOpen={isDevDrawerOpen}
        onClose={() => setIsDevDrawerOpen(false)}
      />

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Unobtrusive Toasts */}
      <Toast toasts={toasts} onDismiss={removeToast} />
    </div>
  );
};

export default DaftarSiswa;
