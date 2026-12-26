// src/modules/department/department.controller.js
const service = require('./department.service');
const { idSchema, departmentSchema } = require('./department.validator');

async function findAll(req,res){
    try {
    const data = await service.findAll();
    res.status(200).json({
      success: true,
      message: 'Berhasil mengambil data',
      data: data,
    });
  } catch (error) {
    
    res.status(500).json({ success: false, message: error.message });
  }
}


// GET /api/departments/:id
async function findById(req, res) {
  try{
   // 1. Cek ID pakai Zod
   const cekId = idSchema.safeParse(req.params.id);
   if(!cekId.success){
    return res.status(400).json({
        success: false,
        message: cekId.error.issues[0].message,
      });
   }

// 2. Panggil service dengan ID yang sudah rapi (berbentuk angka)
   const data = await service.findById(cekId.data);
     res.status(200).json({
      success: true,
      message: 'Berhasil mengambil detail',
      data: data,
    });

  }catch(error){
 
  res.status(404).json({ 
    success: false, 
    message: error.message });

  }
   }


  async function create(req,res){
    try{
    // 1. Cek body JSON pakai Zod
    const cekBody = departmentSchema.safeParse(req.body);
    if(!cekBody.success){
        return res.status(400).json({
        success: false,
        message: cekBody.error.issues[0].message});
    }
    // 2. Ambil data yang sudah lolos validasi & di-trim
    const { departmentName, locationId } = cekBody.data;
    const data = await service.create(departmentName, locationId);

    res.status(201).json({
      success: true,
      message: 'Department berhasil dibuat',
      data: data,
    });


    }
    catch(error){
    console.log('ERROR ASLI:', error);
    res.status(500).json({ 
        success: false, 
        message: error.message });

    }
   }


   async function update(req,res){
   try{
   // 1. Cek ID di URL
   const cekId = idSchema.safeParse(req.params.id);
   if(!cekId.success){
    return res.status(400).json({
        success: false,
        message: cekId.error.issues[0].message,
      });
   }

   // 2. Cek body JSON
   const cekBody = departmentSchema.safeParse(req.body);
     if(!cekBody.success){
        return res.status(400).json({
        success: false,
        message: cekBody.error.issues[0].message,
      });
     }
     
    const { departmentName, locationId, departmentId } = cekBody.data;
    const data = await service.update(cekId.data, departmentName, locationId, departmentId);

    res.status(200).json({
      success: true,
      message: 'Department berhasil diupdate',
      data: data,
    });

   }catch(error){
    res.status(404).json({ 
        success: false, 
        message: error.message });

   }

   }


  async function remove(req,res){
    try{
     const cekId = idSchema.safeParse(req.params.id);
     if (!cekId.success) {
      return res.status(400).json({
        success: false,
        message: cekId.error.issues[0].message,
      });
    }
    
    const result = await service.remove(cekId.data);
    res.status(200).json({
      success: true,
      message: result.message,
    });


    }
    catch(error){
     res.status(404).json({ 
        success: false, 
        message: error.message });
    }
   }

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};