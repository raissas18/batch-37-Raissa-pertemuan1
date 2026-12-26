const {Employee} = require('../../database/models');

// Fungsi ambil semua data karyawan, urut dari ID terkecil ke terbesar
async function getAllEmployees() {
  return await Employee.findAll({
    order: [['employee_id', 'ASC']],
  });
}

// Ambil 1 data karyawan berdasarkan ID-nya
async function getEmployeeById(id) {
  return await Employee.findByPk(id);
}

// Cari 1 karyawan berdasarkan email (untuk mencegah email kembar)
async function getEmployeeByEmail(email) {
  return await Employee.findOne({
    where: { email: email },
  });
}

// Simpan karyawan baru ke database
async function createEmployee(data) {
  return await Employee.create({
    first_name: data.firstName || null,
    last_name: data.lastName,
    email: data.email,
    phone_number: data.phoneNumber || null,
    hire_date: data.hireDate,
    job_id: data.jobId,
    salary: data.salary,
    manager_id: data.managerId || null,
    department_id: data.departmentId || null,
    employment_status: data.employmentStatus,
    employment_type: data.employmentType,
    termination_date: data.terminationDate || null,
  });
}

// Ubah data karyawan yang sudah ada berdasarkan ID
async function updateEmployee(id, data) {
return await Employee.update(
    {
      first_name: data.firstName || null,
      last_name: data.lastName,
      email: data.email,
      phone_number: data.phoneNumber || null,
      hire_date: data.hireDate,
      job_id: data.jobId,
      salary: data.salary,
      manager_id: data.managerId || null,
      department_id: data.departmentId || null,
      employment_status: data.employmentStatus,
      employment_type: data.employmentType,
      termination_date: data.terminationDate || null,
    },
    {
      where: { employee_id: id },
    }
  );

}

// Hapus 1 karyawan berdasarkan ID
async function deleteEmployee(id) {
  return await Employee.destroy({
    where: { employee_id: id },
  });
}

module.exports = {
  getAllEmployees,
  getEmployeeById,
  getEmployeeByEmail,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};


