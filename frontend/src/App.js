import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import DaftarSiswa from './components/daftarSiswa';
import EditSiswa from './components/editSiswa';
import TambahSiswa from './components/tambahSiswa';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DaftarSiswa />} />
        <Route path="/tambah" element={<TambahSiswa />} />
        <Route path="/edit/:id" element={<EditSiswa />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
