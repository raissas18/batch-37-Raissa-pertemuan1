const repo = require('./employee.repository');

// Ambil semua karyawan
async function findAll() {
  return await repo.getAllEmployees();
}

// Ambil detail 1 karyawan
async function findById(id) {
  const data = await repo.getEmployeeById(id);
  if (!data) {
    throw new Error('Employee tidak ditemukan');
  }
  return data;
}

// Tambah karyawan baru
async function create(payload) {
  // Cek dulu: apakah email ini sudah dipakai karyawan lain?
  const cekEmail = await repo.getEmployeeByEmail(payload.email);
  if (cekEmail) {
    throw new Error('Email sudah terdaftar');
  }

  return await repo.createEmployee(payload);
}

// Ubah data karyawan
async function update(id, payload) {
// 1. Cek dulu: apakah karyawan yang mau diubah memang ada?
  const cek = await repo.getEmployeeById(id);
  if (!cek) {
    throw new Error('Employee tidak ditemukan');
  }
  // 2. Cek apakah email baru sudah dipakai karyawan LAIN
  const cekEmail = await repo.getEmployeeByEmail(payload.email);
  if (cekEmail && cekEmail.employee_id !== id) {
    throw new Error('Email sudah digunakan oleh employee lain');
  }
  // 3. Lakukan update lalu kembalikan data terbarunya
  await repo.updateEmployee(id, payload);
  return await repo.getEmployeeById(id);


}

// Hapus karyawan
async function remove(id) {
  const cek = await repo.getEmployeeById(id);
  if (!cek) {
    throw new Error('Employee tidak ditemukan');
  }

  await repo.deleteEmployee(id);
  return cek;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};

