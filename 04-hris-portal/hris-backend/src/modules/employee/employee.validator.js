const { z } = require('zod');

// Aturan untuk mengecek ID di URL (contoh: /api/employees/100)
const idParamSchema = z.coerce
  .number({ invalid_type_error: 'ID harus berupa angka' })
  .int('ID harus bilangan bulat')
  .positive('ID harus lebih dari 0');

// Aturan untuk mengecek isi data JSON dari Postman

const employeeSchema = z
  .object({
    // Nama depan boleh kosong, maksimal 20 huruf
    firstName: z
      .string()
      .trim()
      .max(20, 'firstName maksimal 20 karakter')
      .optional()
      .nullable(),

    // Nama belakang wajib diisi, maksimal 25 huruf
    lastName: z
      .string({ required_error: 'lastName wajib diisi' })
      .trim()
      .min(1, 'lastName wajib diisi')
      .max(25, 'lastName maksimal 25 karakter'),

    // Email wajib diisi, format harus email yang benar, otomatis jadi huruf kecil
    email: z
      .string({ required_error: 'email wajib diisi' })
      .trim()
      .toLowerCase()
      .email('Format email tidak valid')
      .max(100, 'email maksimal 100 karakter'),

    // Nomor HP boleh kosong, maksimal 20 karakter
    phoneNumber: z
      .string()
      .trim()
      .max(20, 'phoneNumber maksimal 20 karakter')
      .optional()
      .nullable(),

    // Tanggal masuk kerja wajib format Tahun-Bulan-Tanggal (YYYY-MM-DD)
    hireDate: z
      .string({ required_error: 'hireDate wajib diisi' })
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Format hireDate harus YYYY-MM-DD'),

    // jobId wajib angka bulat positif
    jobId: z.coerce
      .number({ invalid_type_error: 'jobId harus berupa angka' })
      .int('jobId harus bilangan bulat')
      .positive('jobId harus lebih dari 0'),

    // Gaji wajib angka dan harus lebih dari 0
    salary: z.coerce
      .number({ invalid_type_error: 'salary harus berupa angka' })
      .positive('salary harus lebih dari 0'),

    // ID atasan dan departemen boleh kosong
    managerId: z.coerce.number().int().positive().optional().nullable(),
    departmentId: z.coerce.number().int().positive().optional().nullable(),

    // Wajib persis "ACTIVE" (huruf besar semua). Jika tidak dikirim, otomatis diisi "ACTIVE"
    employmentStatus: z
      .literal('ACTIVE', {
        errorMap: () => ({
          message: 'employmentStatus harus bernilai tepat "ACTIVE" (huruf besar semua)',
        }),
      })
      .default('ACTIVE'),

    // Wajib persis "PERMANENT" (huruf besar semua). Jika tidak dikirim, otomatis diisi "PERMANENT"
    employmentType: z
      .literal('PERMANENT', {
        errorMap: () => ({
          message: 'employmentType harus bernilai tepat "PERMANENT" (huruf besar semua)',
        }),
      })
      .default('PERMANENT'),

    // Tanggal berhenti/resign boleh kosong, jika diisi harus format YYYY-MM-DD
    terminationDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Format terminationDate harus YYYY-MM-DD')
      .optional()
      .nullable(),
  })
  // Pengecekan tambahan: tanggal berhenti tidak boleh lebih awal dari tanggal masuk
  .refine(
    (data) => {
      if (!data.terminationDate) return true;
      return data.terminationDate >= data.hireDate;
    },
    {
      message: 'terminationDate tidak boleh lebih awal dari hireDate',
      path: ['terminationDate'],
    }
  );

module.exports = {
  idParamSchema,
  employeeSchema,
};