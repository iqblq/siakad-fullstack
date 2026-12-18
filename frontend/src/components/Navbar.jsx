import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isDemo, isCheckingBackend, onCheckBackend, onResetDemo, onOpenDevDrawer, onOpenAddModal }) => {
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand / Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm ring-1 ring-slate-900/10">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <Link to="/" className="text-base font-bold tracking-tight text-slate-900 hover:text-slate-700 transition">
                SIAKAD Siswa
              </Link>
              <span className="hidden sm:inline-flex items-center rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 border border-slate-200">
                v1.0
              </span>
            </div>
            <p className="hidden text-xs text-slate-500 sm:block">Sistem Informasi Manajemen Data Akademik</p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Connection Status Badge */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowStatusMenu(!showStatusMenu)}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border transition ${
                isDemo
                  ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
              title="Klik untuk detail koneksi"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isCheckingBackend
                    ? 'bg-slate-400 animate-ping'
                    : isDemo
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
              />
              <span className="hidden md:inline">
                {isCheckingBackend
                  ? 'Mengecek...'
                  : isDemo
                  ? 'Interactive Demo'
                  : 'Live Backend (MySQL)'}
              </span>
              <span className="md:hidden">{isDemo ? 'Demo' : 'Online'}</span>
              <svg className="h-3 w-3 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* Dropdown status details */}
            {showStatusMenu && (
              <div
                className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-xl ring-1 ring-slate-900/5 text-xs z-40 animate-in fade-in duration-100"
                onMouseLeave={() => setShowStatusMenu(false)}
              >
                <div className="border-b border-slate-100 pb-2 mb-2">
                  <p className="font-semibold text-slate-900">
                    Status Koneksi: {isDemo ? 'Interactive Demo' : 'Live Backend (MySQL)'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    {isDemo
                      ? 'Berjalan dalam mode demo interaktif. Anda dapat mencoba seluruh fitur CRUD (tambah, edit, hapus, filter, ekspor) secara instan di browser.'
                      : 'Terhubung langsung ke Node.js Express & MySQL database.'}
                  </p>
                </div>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setShowStatusMenu(false);
                      onCheckBackend();
                    }}
                    className="w-full flex items-center justify-between rounded-md px-2 py-1.5 text-left text-slate-700 hover:bg-slate-100 transition"
                  >
                    <span>Cek Ulang Server API</span>
                    <svg className="h-3.5 w-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                  {isDemo && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowStatusMenu(false);
                        onResetDemo();
                      }}
                      className="w-full flex items-center justify-between rounded-md px-2 py-1.5 text-left text-slate-700 hover:bg-slate-100 transition"
                    >
                      <span>Reset Data Contoh</span>
                      <svg className="h-3.5 w-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Portofolio & Tech Drawer Trigger */}
          <button
            type="button"
            onClick={onOpenDevDrawer}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition focus:outline-none"
          >
            <svg className="h-3.5 w-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="hidden sm:inline">Portofolio</span>
          </button>

          {/* Tambah Siswa Button */}
          {onOpenAddModal ? (
            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
              </svg>
              <span>Tambah Siswa</span>
            </button>
          ) : (
            <Link
              to="/tambah"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
              </svg>
              <span>Tambah Siswa</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
