const {z} = require('zod');
// Aturan untuk cek ID di URL (contoh: /api/departments/12)
const idSchema = z.coerce
.number({ invalid_type_error: 'ID harus berupa angka' })
.int('ID harus bilangan bulat')
.positive('ID harus lebih dari 0');

// Aturan untuk tambah/ubah data department
const departmentSchema = z.object({
 departmentId: z.coerce.number().int().positive().optional(),
 departmentName: z
 .string({ required_error: 'departmentName wajib diisi' })
 .trim()
 .min(2, 'departmentName minimal 2 karakter')
 .max(30, 'departmentName maksimal 30 karakter'),
 locationId: z.coerce.number().int().positive().optional().nullable(),

});

module.exports = {
  idSchema,
  departmentSchema,
};