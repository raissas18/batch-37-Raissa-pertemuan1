const express = require('express');

const router = express.Router();
const controller = require('./department.controller')

router.get('/hr/departments-base', controller.findAll);
router.get('/departments/:id', controller.findById);
router.post('/departments', controller.create);
router.put('/departments/:id', controller.update);
router.delete('/departments/:id', controller.remove);




module.exports = router;

