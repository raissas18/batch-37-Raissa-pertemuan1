import {
  employees,
  sleep,
  attendances,
  businessTrips,
  medicalClaims,
  medicalPolicy,
  taxProfiles,
  ptkpTable,
  taxBrackets,
} from './Data.js';

// 1. Cari data karyawan (simulasi async DB query)
async function findEmployee(employeeId) {
  await sleep(100);
  const employee = employees.find((emp) => emp.id === employeeId);
  if (!employee) {
    throw new Error(`Employee dengan ID ${employeeId} tidak ditemukan`);
  }
  return employee;
}

//const emp1 = await findEmployee(1);
//console.log(emp1);


async function calculateAbsensi(employee, period) {
  await sleep(150);
  const record = attendances.find(
    (att) => att.employeeId === employee.id && att.period === period
  );

  if (!record || record.alpha === 0) {
    return { alpha: 0, deduction: 0 };
  }

  const deduction = Math.round((employee.salary / record.hariKerja) * record.alpha);
  return { alpha: record.alpha, deduction };
}

//const emp3 = await findEmployee(3);
//const absensi3 = await calculateAbsensi(emp3, '2026-11');
//console.log(absensi3);


// 3. Hitung PPh 21 (bergantung pada hasil calculateAbsensi)

async function calculateTaxPPH(employee, attendanceDeduction){
  await sleep(150);
  const profile = taxProfiles.find((tp) => tp.employeeId === employee.id);
  if (!profile) return 0;

  // Penghasilan bulanan setelah potongan alpha, disetahunkan
  const monthlyIncome = employee.salary - attendanceDeduction;
  const annualGross = monthlyIncome * 12;

  // Biaya jabatan: 5% dari penghasilan bruto, maks Rp6.000.000/tahun
  const biayaJabatan = Math.min(annualGross * 0.05, 6_000_000);
  const ptkp = ptkpTable[profile.ptkpStatus] || 0;

  // Penghasilan Kena Pajak (PKP)
  const pkp = Math.max(0, annualGross - biayaJabatan - ptkp);

  // Hitung tarif progresif
  let annualTax = 0;
  let prevLimit = 0;

  for (const bracket of taxBrackets) {
    if (pkp <= prevLimit) break;
    const taxableInBracket = Math.min(pkp, bracket.upTo) - prevLimit;
    annualTax += taxableInBracket * bracket.rate;
    prevLimit = bracket.upTo;
  }

  // Tanpa NPWP: tarif ditambah 20%
  if (!profile.hasNpwp) {
    annualTax *= 1.2;
  }
  
  return Math.round(annualTax / 12);

}

function calculateDays(start,end){
//   const start = new Date(trip.startDate);
  //  const end = new Date(trip.endDate);
    // Hitung jumlah hari (inklusif)
  
    return (Math.floor((new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24)) + 1);
     
    
}



// 4. Hitung perjalanan dinas (status COMPLETED pada periode berjalan)
async function calculateBusinessTrip(employeeId, period){
await sleep(200);
const trips = businessTrips.filter(
    (trip) =>
      trip.employeeId === employeeId &&
      trip.status === 'COMPLETED' &&
      trip.startDate.startsWith(period)
  );

  return trips.reduce((total, trip) => {
  
    const days = calculateDays(trip.startDate,trip.endDate);
    
    const tripCost = days * trip.dailyAllowance + trip.transportCost + trip.accommodationCost;
    return total + tripCost;
  }, 0);

}

//const trip1 = await calculateBusinessTrip(1, '2026-11');
//console.log(trip1);

async function calculateMedical(employee, period) {

  await sleep(200);
  const claims = medicalClaims.filter(
    (claim) =>
      claim.employeeId === employee.id &&
      claim.status === 'APPROVED' &&
      claim.claimDate.startsWith(period)
  );

  const medicalReimburse = claims.reduce((total, claim) => {
    const cap = medicalPolicy.caps[claim.type] ;
    return total + Math.min(claim.amount, cap);
  }, 0);

  // BPJS Kesehatan: 1% dari gaji, dasar maks Rp12.000.000
  const bpjsBase = Math.min(employee.salary, medicalPolicy.bpjsKesehatanMaxBase);
  const bpjs = Math.round(bpjsBase * medicalPolicy.bpjsKesehatanRate);

  return { medicalReimburse, bpjs };


}

// 6. Generate payroll untuk 1 karyawan sesuai Flow Process
async function generatePayroll(employeeId, period) {
const employee = await findEmployee(employeeId);
// Jalankan 3 cabang secara paralel dengan Promise.all:
  // Cabang 1: calculateAbsensi -> berlanjut ke calculateTaxPPH
  // Cabang 2: calculateBusinessTrip
  // Cabang 3: calculateMedical
  const [absensiAndTax, businessTrip, medical] = await Promise.all ([
    calculateAbsensi(employee, period).then(async (absensi) => {
      const pph = await calculateTaxPPH(employee, absensi.deduction);
      return { attendanceDeduction: absensi.deduction, pph };
    }),
    calculateBusinessTrip(employee.id, period),
    calculateMedical(employee, period),
  ]);

  const totalPayroll =
    employee.salary +
    businessTrip +
    medical.medicalReimburse -
    absensiAndTax.attendanceDeduction -
    medical.bpjs -
    absensiAndTax.pph;

    return {
    employeeId: employee.id,
    name: employee.name,
    basicSalary: employee.salary,
    businessTrip,
    medical: medical.medicalReimburse,
    attendanceDeduction: absensiAndTax.attendanceDeduction,
    bpjs: medical.bpjs,
    pph: absensiAndTax.pph,
    totalPayroll,
  };


}

//const payroll1 = await generatePayroll(1, '2026-11');
//console.log(payroll1);


// 7. Generate Payroll Summary Report untuk seluruh karyawan
async function generatePayrollSummary(period) {
// Proses semua karyawan secara paralel
const payrolls = await Promise.all(
    employees.map((emp) => generatePayroll(emp.id, period))
  );

  const summary = payrolls.reduce(
    (acc, item) => {
      acc.totalBasicSalary += item.basicSalary;
      acc.totalBusinessTrip += item.businessTrip;
      acc.totalMedical += item.medical;
      acc.totalAttendanceDeduction += item.attendanceDeduction;
      acc.totalBPJS += item.bpjs;
      acc.totalPPH += item.pph;
      acc.totalPayroll += item.totalPayroll;
      return acc;
    },{
      period,
      totalEmployee: payrolls.length,
      totalBasicSalary: 0,
      totalBusinessTrip: 0,
      totalMedical: 0,
      totalAttendanceDeduction: 0,
      totalBPJS: 0,
      totalPPH: 0,
      totalPayroll: 0,
    }
  );

  return summary;


}

// Eksekusi program
const run = async () => {
  try {
    const report = await generatePayrollSummary('2026-11');
    console.log(report);
  } catch (error) {
    console.error('Gagal generate payroll:', error.message);
  }
};

run();