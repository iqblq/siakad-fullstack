import React from 'react';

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

const StatsCards = ({ data = [] }) => {
  const totalStudents = data.length;

  const jurusanCounts = data.reduce((acc, curr) => {
    const j = curr.jurusan_siswa || 'Lainnya';
    acc[j] = (acc[j] || 0) + 1;
    return acc;
  }, {});

  const uniqueJurusanCount = Object.keys(jurusanCounts).length;

  let topJurusan = '-';
  let maxCount = 0;
  for (const [jurusan, count] of Object.entries(jurusanCounts)) {
    if (count > maxCount) {
      maxCount = count;
      topJurusan = jurusan;
    }
  }

  const validAges = data
    .map((s) => calculateAge(s.tgl_lahir))
    .filter((a) => typeof a === 'number' && !isNaN(a) && a > 0);

  const avgAge = validAges.length
    ? (validAges.reduce((sum, a) => sum + a, 0) / validAges.length).toFixed(1)
    : '-';

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {/* Total Siswa */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition hover:border-slate-300">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">Total Siswa</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </span>
        </div>
        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{totalStudents}</p>
        <p className="mt-1 text-[11px] text-slate-500">Terdaftar aktif di sistem</p>
      </div>

      {/* Jurusan Aktif */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition hover:border-slate-300">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">Program / Jurusan</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </span>
        </div>
        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{uniqueJurusanCount}</p>
        <p className="mt-1 text-[11px] text-slate-500">Bidang keahlian terdata</p>
      </div>

      {/* Rata-Rata Usia */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition hover:border-slate-300">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">Rata-rata Usia</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </span>
        </div>
        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{avgAge} <span className="text-xs font-normal text-slate-500">thn</span></p>
        <p className="mt-1 text-[11px] text-slate-500">Berdasarkan tanggal lahir</p>
      </div>

      {/* Jurusan Terpopuler */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition hover:border-slate-300">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">Jurusan Terbanyak</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </span>
        </div>
        <p className="mt-2 text-sm font-bold tracking-tight text-slate-900 truncate" title={topJurusan}>
          {topJurusan}
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          {maxCount > 0 ? `${maxCount} siswa terdaftar` : 'Belum ada data'}
        </p>
      </div>
    </div>
  );
};

export default StatsCards;
