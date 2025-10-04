// Import library express
const express = require('express');

// Inisialisasi aplikasi express
const app = express();
const PORT = 3000;

// Middleware untuk membaca body JSON dari request
app.use(express.json());

/**
 * Inilah yang Anda maksud dengan "penyimpanannya serta methodnya hanya di local".
 * Kita mendefinisikan semua fungsi/method aritmatika langsung di dalam
 * sebuah objek di server.
 */
const procedures = {
  tambah: (a, b) => {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Parameter harus berupa angka.');
    }
    return a + b;
  },
  kurang: (a, b) => {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Parameter harus berupa angka.');
    }
    return a - b;
  },
  kali: (a, b) => {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Parameter harus berupa angka.');
    }
    return a * b;
  },
  bagi: (a, b) => {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new Error('Parameter harus berupa angka.');
    }
    if (b === 0) {
      // Melempar error jika terjadi pembagian dengan nol
      throw new Error('Tidak bisa melakukan pembagian dengan nol.');
    }
    return a / b;
  },
};

// Membuat satu endpoint utama untuk menangani semua panggilan RPC
app.post('/rpc', (req, res) => {
  // Mengekstrak 'method' dan 'params' dari body request
  const { method, params } = req.body;

  // Cek apakah method yang diminta ada di dalam 'procedures'
  if (!procedures[method]) {
    return res.status(400).json({
      error: `Method '${method}' tidak ditemukan.`,
      result: null,
    });
  }

  // Cek apakah params adalah sebuah array
  if (!Array.isArray(params)) {
    return res.status(400).json({
      error: 'Params harus dalam format array.',
      result: null,
    });
  }

  try {
    // Memanggil method yang sesuai dengan parameter yang diberikan
    const result = procedures[method](...params);

    // Mengirim kembali hasil jika berhasil
    res.status(200).json({
      error: null,
      result: result,
    });
  } catch (error) {
    // Menangani error yang mungkin terjadi di dalam fungsi (misal: pembagian dengan nol)
    res.status(400).json({
      error: error.message,
      result: null,
    });
  }
});

// Menjalankan server pada port yang telah ditentukan
app.listen(PORT, () => {
  console.log(`Server RPC Aritmatika berjalan di http://localhost:${PORT}`);
});