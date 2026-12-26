// src/modules/department/department.service.js
const repo = require('./department.repository');

async function findAll(){
   return await repo.getAllDepartments();
}

async function findById(id){
    const data = await repo.getDepartmentById(id);
  if (!data) {
    throw new Error('Department tidak ditemukan');
  }
  return data;
}

async function create(departmentName, locationId) {
  return await repo.createDepartment(departmentName, locationId);
}

async function update(id, departmentName, locationId,newDepartmentId ) {
  const cek = await repo.getDepartmentById(id);
  if (!cek) {
    throw new Error('Department tidak ditemukan');}

  await repo.updateDepartment(id, departmentName, locationId, newDepartmentId);
  return await repo.getDepartmentById(newDepartmentId || id);
  }


async function remove(id) {
  const cek = await repo.getDepartmentById(id);
  if (!cek) {
    throw new Error('Department tidak ditemukan');
  }

  await repo.deleteDepartment(id);
  return { message: 'Department berhasil dihapus' };
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};