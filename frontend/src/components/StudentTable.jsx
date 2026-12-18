import React from 'react';

const AVATAR_COLORS = [
  'bg-slate-800 text-white',
  'bg-blue-600 text-white',
  'bg-emerald-600 text-white',
  'bg-indigo-600 text-white',
  'bg-amber-600 text-white',
  'bg-purple-600 text-white',
  'bg-rose-600 text-white',
  'bg-teal-600 text-white',
];

function getInitials(name = '') {
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function getAvatarColor(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
}

function calculateAge(birthDateStr) {
  if (!birthDateStr) return null;
  const birth = new Date(birthDateStr);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

const StudentTable = ({ students = [], onSelectStudent, onEditStudent, onDeleteStudent, onResetSearch }) => {
  if (!students.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-12 px-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
        <h3 className="mt-3 text-sm font-semibold text-slate-800">Tidak ada data siswa</h3>
        <p className="mt-1 text-xs text-slate-500 max-w-sm">
          Tidak ada data yang cocok dengan kriteria filter atau pencarian Anda.
        </p>
        {onResetSearch && (
          <button
            type="button"
            onClick={onResetSearch}
            className="mt-4 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition shadow-sm"
          >
            Reset Filter & Pencarian
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 font-semibold text-slate-600">
              <th className="py-3 px-4 w-12 text-center">No</th>
              <th className="py-3 px-4 w-32">Kode Siswa</th>
              <th className="py-3 px-4">Nama Siswa</th>
              <th className="py-3 px-4">Jurusan</th>
              <th className="py-3 px-4">Tanggal Lahir</th>
              <th className="py-3 px-4">Alamat</th>
              <th className="py-3 px-4 w-28 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {students.map((siswa, index) => {
              const age = calculateAge(siswa.tgl_lahir);
              const initials = getInitials(siswa.nama_siswa);
              const avatarColor = getAvatarColor(siswa.nama_siswa);

              return (
                <tr
                  key={siswa.id}
                  className="group transition-colors hover:bg-slate-50/70"
                >
                  {/* No */}
                  <td className="py-3 px-4 text-center font-mono text-slate-400 text-[11px]">
                    {index + 1}
                  </td>

                  {/* Kode Siswa */}
                  <td className="py-3 px-4">
                    <span className="inline-block rounded border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                      {siswa.kode_siswa}
                    </span>
                  </td>

                  {/* Nama Siswa */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${avatarColor}`}
                      >
                        {initials}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectStudent(siswa)}
                        className="text-left font-semibold text-slate-900 hover:text-indigo-600 transition truncate max-w-[200px]"
                        title={siswa.nama_siswa}
                      >
                        {siswa.nama_siswa}
                      </button>
                    </div>
                  </td>

                  {/* Jurusan */}
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                      {siswa.jurusan_siswa}
                    </span>
                  </td>

                  {/* Tanggal Lahir */}
                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                    <div>
                      {siswa.tgl_lahir ? (
                        <>
                          <span>
                            {new Date(`${siswa.tgl_lahir}T00:00:00`).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                          {age !== null && (
                            <span className="ml-1.5 text-[10px] text-slate-400">({age} thn)</span>
                          )}
                        </>
                      ) : (
                        '-'
                      )}
                    </div>
                  </td>

                  {/* Alamat */}
                  <td className="py-3 px-4 text-slate-600 max-w-[200px] truncate" title={siswa.alamat}>
                    {siswa.alamat}
                  </td>

                  {/* Aksi */}
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-1 opacity-90 group-hover:opacity-100">
                      {/* View Detail */}
                      <button
                        type="button"
                        onClick={() => onSelectStudent(siswa)}
                        className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
                        title="Lihat Detail"
                        aria-label="Lihat detail siswa"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>

                      {/* Edit */}
                      <button
                        type="button"
                        onClick={() => onEditStudent(siswa)}
                        className="rounded p-1 text-slate-500 hover:bg-amber-50 hover:text-amber-700 transition"
                        title="Edit Data"
                        aria-label="Edit data siswa"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => onDeleteStudent(siswa)}
                        className="rounded p-1 text-slate-500 hover:bg-rose-50 hover:text-rose-700 transition"
                        title="Hapus Siswa"
                        aria-label="Hapus siswa"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
