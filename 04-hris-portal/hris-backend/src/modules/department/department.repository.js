const {Department} = require('../../database/models');

async function getAllDepartments(){
    return await Department.findAll({
    order: [['department_id', 'ASC']],
  });
}

async function getDepartmentById(id){
    return await Department.findByPk(id);
}

async function createDepartment(departmentName,locationId){
    return await Department.create({
       department_name: departmentName,
       location_id: locationId || null, 
    })
}

async function updateDepartment(id, departmentName, locationId,newDepartmentId){
return await Department.update(
    {department_id: newDepartmentId || id,
    department_name: departmentName,
    location_id: locationId || null,},{
    where: { department_id: id } 
   });
}

async function deleteDepartment(id) {
  return await Department.destroy({
    where: { department_id: id },
  });
}

module.exports = {
  getAllDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
};
