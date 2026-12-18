import React, { useState, useEffect } from 'react';

const DEFAULT_DEV_INFO = {
  name: 'Ikbal',
  title: 'Fullstack Web Developer',
  email: 'ikbal.developer@example.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  portfolio: 'https://github.com',
  bio: 'Fullstack Web Developer yang berfokus pada pengembangan aplikasi web modern, performan, responsif, dan scalable dengan React, Node.js, Express, dan basis data MySQL.',
};

const DeveloperDrawer = ({ isOpen, onClose }) => {
  const [devInfo, setDevInfo] = useState(() => {
    try {
      const saved = localStorage.getItem('siakad_dev_info');
      return saved ? JSON.parse(saved) : DEFAULT_DEV_INFO;
    } catch {
      return DEFAULT_DEV_INFO;
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(devInfo);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSaveInfo = (e) => {
    e.preventDefault();
    setDevInfo(form);
    localStorage.setItem('siakad_dev_info', JSON.stringify(form));
    setIsEditing(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl ring-1 ring-slate-900/10 flex flex-col animate-in slide-in-from-right duration-200">
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50/70">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Portofolio Showcase</span>
              <h2 className="text-base font-semibold text-slate-900">Tentang Pengembang & Proyek</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 focus:outline-none transition"
              aria-label="Tutup panel"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-slate-700">
            {/* Developer Profile Card */}
            <div className="rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white font-bold text-lg shadow-sm">
                  {devInfo.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-900 truncate">{devInfo.name}</h3>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(devInfo);
                        setIsEditing(!isEditing);
                      }}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                    >
                      {isEditing ? 'Batal' : 'Edit Profil'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500">{devInfo.title}</p>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 border border-emerald-200/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Open to Opportunities
                  </div>
                </div>
              </div>

              {isEditing ? (
                <form onSubmit={handleSaveInfo} className="mt-4 space-y-3 pt-3 border-t border-slate-200 text-xs">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Role / Headline</label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Bio Singkat</label>
                    <textarea
                      rows="2"
                      value={form.bio}
                      onChange={(e) => setForm({ ...form, bio: e.target.value })}
                      className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-slate-800"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-medium text-slate-700 mb-1">GitHub URL</label>
                      <input
                        type="text"
                        value={form.github}
                        onChange={(e) => setForm({ ...form, github: e.target.value })}
                        className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-slate-700 mb-1">LinkedIn URL</label>
                      <input
                        type="text"
                        value={form.linkedin}
                        onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                        className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-slate-800"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="submit"
                      className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition"
                    >
                      Simpan Profil
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{devInfo.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-slate-200">
                    {devInfo.github && (
                      <a
                        href={devInfo.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 hover:bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 transition"
                      >
                        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          />
                        </svg>
                        GitHub
                      </a>
                    )}
                    {devInfo.linkedin && (
                      <a
                        href={devInfo.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-sky-50 hover:bg-sky-100 px-2.5 py-1 text-xs font-medium text-sky-700 transition"
                      >
                        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.53 1.53 0 0 0 1.53-1.53c0-.85-.68-1.54-1.53-1.54a1.54 1.54 0 0 0-1.54 1.54c0 .85.69 1.53 1.54 1.53m1.4 9.74v-8.37H5.06v8.37h2.8z" />
                        </svg>
                        LinkedIn
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Project Overview */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Tentang Proyek Ini</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Aplikasi ini dikembangkan sebagai karya evaluasi dan portofolio kompetensi pengembangan web fullstack.
                Mengimplementasikan sistem CRUD data siswa secara terstruktur dengan validasi input, client-side caching (SWR),
                arsitektur REST API Node.js, dan antarmuka responsif tanpa bloat.
              </p>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">Tech Stack & Tools</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                  <span className="font-semibold text-slate-900 block">Frontend</span>
                  <span className="text-slate-600 text-[11px] block mt-0.5">React 19, Tailwind CSS, SWR, Axios, React Router 7</span>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                  <span className="font-semibold text-slate-900 block">Backend</span>
                  <span className="text-slate-600 text-[11px] block mt-0.5">Node.js, Express.js REST API, CORS</span>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                  <span className="font-semibold text-slate-900 block">Database</span>
                  <span className="text-slate-600 text-[11px] block mt-0.5">MySQL (mysql2 connection pool, SQL Sanitized)</span>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                  <span className="font-semibold text-slate-900 block">Fitur Portofolio</span>
                  <span className="text-slate-600 text-[11px] block mt-0.5">Search, Filter, Stats, CSV/JSON Export, Interactive Demo Fallback</span>
                </div>
              </div>
            </div>

            {/* REST API Endpoints */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">REST API Endpoints</h4>
              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="flex items-center gap-2 rounded bg-slate-100 px-2.5 py-1.5 text-slate-800">
                  <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white font-sans">GET</span>
                  <span className="text-slate-700">/api/siswa</span>
                  <span className="ml-auto text-[10px] text-slate-400 font-sans">Semua data</span>
                </div>
                <div className="flex items-center gap-2 rounded bg-slate-100 px-2.5 py-1.5 text-slate-800">
                  <span className="rounded bg-sky-600 px-1.5 py-0.5 text-[9px] font-bold text-white font-sans">GET</span>
                  <span className="text-slate-700">/api/siswa/:id</span>
                  <span className="ml-auto text-[10px] text-slate-400 font-sans">Detail siswa</span>
                </div>
                <div className="flex items-center gap-2 rounded bg-slate-100 px-2.5 py-1.5 text-slate-800">
                  <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-[9px] font-bold text-white font-sans">POST</span>
                  <span className="text-slate-700">/api/siswa</span>
                  <span className="ml-auto text-[10px] text-slate-400 font-sans">Tambah baru</span>
                </div>
                <div className="flex items-center gap-2 rounded bg-slate-100 px-2.5 py-1.5 text-slate-800">
                  <span className="rounded bg-amber-600 px-1.5 py-0.5 text-[9px] font-bold text-white font-sans">PUT</span>
                  <span className="text-slate-700">/api/siswa/:id</span>
                  <span className="ml-auto text-[10px] text-slate-400 font-sans">Update data</span>
                </div>
                <div className="flex items-center gap-2 rounded bg-slate-100 px-2.5 py-1.5 text-slate-800">
                  <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[9px] font-bold text-white font-sans">DELETE</span>
                  <span className="text-slate-700">/api/siswa/:id</span>
                  <span className="ml-auto text-[10px] text-slate-400 font-sans">Hapus data</span>
                </div>
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="border-t border-slate-200 p-4 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
            <span>UIN & BLK Node.js Project</span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-900 px-3.5 py-1.5 font-medium text-white hover:bg-slate-800 transition"
            >
              Tutup Panel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeveloperDrawer;
