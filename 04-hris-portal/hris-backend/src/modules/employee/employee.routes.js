// src/modules/employee/employee.routes.js

const express = require('express');
const router = express.Router();
const controller = require('./employee.controller');

router.get('/', controller.findAll);         // Ambil semua karyawan
router.get('/:id', controller.findById);     // Ambil 1 karyawan
router.post('/', controller.create);         // Tambah karyawan baru
router.put('/:id', controller.update);       // Ubah data karyawan
router.delete('/:id', controller.remove);    // Hapus karyawan

module.exports = router;