const service = require('./employee.service');
const { idParamSchema,employeeSchema } = require('./employee.validator');

// Untuk GET /api/employees
async function findAll(req,res){
    try{
    const data = await service.findAll();
    res.status(200).json({
      success: true,
      message: 'Berhasil mengambil data employees',
      data: data,
    });
    }
    catch(error){
     res.status(500).json({
      success: false,
      message: error.message,
    });
    } }

// GET /api/employees/:id

async function findById(req, res) {
  try{
   
  // Cek apakah ID di URL berupa angka valid
    const cekId = idParamSchema.safeParse(req.params.id);
    if (!cekId.success) {
      return res.status(400).json({
        success: false,
        message: cekId.error.issues[0].message,
      });
    }

    const data = await service.findById(cekId.data);
    res.status(200).json({
      success: true,
      message: 'Berhasil mengambil detail employee',
      data: data,
    });
  }
  catch(error){
  res.status(404).json({
      success: false,
      message: error.message,
    });
  }
}

// POST /api/employees
async function create(req, res) {
try{
const cekBody = employeeSchema.safeParse(req.body);
    if (!cekBody.success) {
      return res.status(400).json({
        success: false,
        message: cekBody.error.issues[0].message,
      });
    }

const data = await service.create(cekBody.data);
    res.status(201).json({
      success: true,
      message: 'Employee berhasil dibuat',
      data: data,
    });

}
catch(error){
  res.status(500).json({
      success: false,
      message: error.errors?.[0]?.message || error.message,
    });

}
}


// PUT /api/employees/:id
async function update(req, res) {
  try {
    // 1. Cek ID di URL
    const cekId = idParamSchema.safeParse(req.params.id);
    if (!cekId.success) {
      return res.status(400).json({
        success: false,
        message: cekId.error.issues[0].message,
      });
    }

    // 2. Cek isi body JSON
    const cekBody = employeeSchema.safeParse(req.body);
    if (!cekBody.success) {
      return res.status(400).json({
        success: false,
        message: cekBody.error.issues[0].message,
      });
    }

    const data = await service.update(cekId.data, cekBody.data);
    res.status(200).json({
      success: true,
      message: 'Employee berhasil diupdate',
      data: data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.errors?.[0]?.message || error.message,
    });
  }
}


// DELETE /api/employees/:id
async function remove(req, res) {
  try {
    const cekId = idParamSchema.safeParse(req.params.id);
    if (!cekId.success) {
      return res.status(400).json({
        success: false,
        message: cekId.error.issues[0].message,
      });
    }

    const data = await service.remove(cekId.data);
    res.status(200).json({
      success: true,
      message: 'Employee berhasil dihapus',
      data: data,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
}



module.exports = {
   findAll,
   findById,
   create,
   update,
   remove,
  };
    