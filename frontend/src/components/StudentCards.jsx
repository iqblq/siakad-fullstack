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

const StudentCards = ({ students = [], onSelectStudent, onEditStudent, onDeleteStudent }) => {
  if (!students.length) return null;

  return (
    <div className="md:hidden space-y-3">
      {students.map((siswa) => {
        const age = calculateAge(siswa.tgl_lahir);
        const initials = getInitials(siswa.nama_siswa);
        const avatarColor = getAvatarColor(siswa.nama_siswa);

        return (
          <div
            key={siswa.id}
            className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${avatarColor}`}
                >
                  {initials}
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectStudent(siswa)}
                    className="text-left font-semibold text-slate-900 hover:text-indigo-600 transition"
                  >
                    {siswa.nama_siswa}
                  </button>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
                      {siswa.kode_siswa}
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                      {siswa.jurusan_siswa}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <div>
                <span className="block text-[10px] text-slate-400">Tanggal Lahir</span>
                <span>
                  {siswa.tgl_lahir
                    ? new Date(`${siswa.tgl_lahir}T00:00:00`).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })
                    : '-'}
                  {age !== null && <span className="text-[10px] text-slate-400 ml-1">({age} thn)</span>}
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400">Alamat</span>
                <span className="truncate block" title={siswa.alamat}>
                  {siswa.alamat || '-'}
                </span>
              </div>
            </div>

            <div className="mt-3.5 flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => onSelectStudent(siswa)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                Detail
              </button>
              <button
                type="button"
                onClick={() => onEditStudent(siswa)}
                className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 hover:bg-amber-100 transition"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDeleteStudent(siswa)}
                className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-800 hover:bg-rose-100 transition"
              >
                Hapus
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StudentCards;
