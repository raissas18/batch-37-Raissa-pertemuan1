const EMPLOYMENT_STATUS = ['ACTIVE'];
const EMPLOYMENT_TYPE = ['PERMANENT'];

let employees=[];
let nextIdEmployee = 1;
let nextIdDepartment = 1;



function insertEmployee(input){
const {first_name,
       last_name,
       email,
       phone_number,
       //buatkan constraint
       hire_date,
       salary,
       employment_status = 'ACTIVE',
       employment_type = 'PERMANENT',
       manager_id = null,
       createdAt = new Date(),
       updatedAt = new Date() } = input;
     
       // CONSTRAINT NOT NULL
       if (!last_name) throw new Error('last_name tidak boleh null');
       if (!email) throw new Error('email tidak boleh null');
       if (!phone_number) throw new Error('phone_number tidak boleh null');
       
        //CONSTRAINT UNIQUE
        if (employees.some((e) => e.email === email))
         throw new Error(`email ${email} already exist`);
  
         //CONSTRAINT CHECK
       if (typeof salary != 'number' || salary <= 0)
       throw new Error('salary harus > 0 dan bertipe number');
        
       if (salary >= 1_000_000_000)
       throw new Error(`credit limit melebih NUMERIC(8,2) (numeric overflow)`);

      if (!EMPLOYMENT_TYPE.includes(employment_type))
      throw new Error(`employment_status tidak valid ${employment_type}`);

      if (!EMPLOYMENT_STATUS.includes(employment_status))
      throw new Error(`employment_status tidak valid ${employment_status}`);


      const now = new Date();
       
      const row ={
        employeeId: nextIdEmployee++,
        first_name,
        last_name,
        email,
        phone_number,
        salary,
        hire_date,
        employment_status,
        employment_type,
        createdAt: now,
        updatedAt: now,
        department_id: nextIdDepartment++,
        manager_id
      }

      employees.push(row);
      return row
    } 

    try{
        insertEmployee(
            {
       first_name: 'Steven',
       last_name: 'King',
       email: 'steven.king@acme.us',
       phone_number: '515.123.4567',
       hire_date: new Date('1987-06-17'),
       salary : 24_000,
       employment_status : 'ACTIVE',
       employment_type : 'PERMANENT',
            }
        );

       insertEmployee(
        {
            first_name: 'Neena',
            last_name: 'Kochhar',
            email: 'neena.kochhar@acme.us',
            phone_number: '515.123.4568',
            hire_date: new Date('1989-09-21'),
            salary: 17_000,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'Lex',
            last_name: 'De Haan',
            email: 'lex.de.haan@acme.us',
            phone_number: '515.123.4569',
            hire_date: new Date('1993-01-13'),
            salary: 17_000,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'Alexander',
            last_name: 'Hunold',
            email: 'alexander.hunold@acme.us',
            phone_number: '590.423.4567',
            hire_date: new Date('1990-01-03'),
            salary: 9_000,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'Bruce',
            last_name: 'Ernst',
            email: 'bruce.ernst@acme.us',
            phone_number: '590.423.4568',
            hire_date: new Date('1991-05-21'),
            salary: 6_000,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'David',
            last_name: 'Austin',
            email: 'david.austin@acme.us',
            phone_number: '590.423.4569',
            hire_date: new Date('1997-06-25'),
            salary: 4_800,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'Valli',
            last_name: 'Pataballa',
            email: 'valli.pataballa@acme.us',
            phone_number: '590.423.4560',
            hire_date: new Date('1998-02-05'),
            salary: 4_800,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'Diana',
            last_name: 'Lorentz',
            email: 'diana.lorentz@acme.us',
            phone_number: '590.423.5567',
            hire_date: new Date('1999-02-07'),
            salary: 4_200,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'Nancy',
            last_name: 'Greenberg',
            email: 'nancy.greenberg@acme.us',
            phone_number: '515.124.4569',
            hire_date: new Date('1994-08-17'),
            salary: 12_000,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'Daniel',
            last_name: 'Faviet',
            email: 'daniel.faviet@acme.us',
            phone_number: '515.124.4169',
            hire_date: new Date('1994-08-16'),
            salary: 9_000,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    insertEmployee(
        {
            first_name: 'John',
            last_name: 'Chen',
            email: 'john.chen@acme.us',
            phone_number: '515.124.4269',
            hire_date: new Date('1997-09-28'),
            salary: 8_200,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

     insertEmployee(
        {
            first_name: 'Ismael',
            last_name: 'Sciarra',
            email: 'ismael.sciarra@acme.us',
            phone_number: '515.124.4369',
            hire_date: new Date('1997-09-30'),
            salary: 7_700,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );
    insertEmployee(
        {
            first_name: 'Jose Manuel',
            last_name: 'Urman',
            email: 'jose.manuel.urman@acme.us',
            phone_number: '515.124.4469',
            hire_date: new Date('1998-03-07'),
            salary: 7_800,
            employment_status: 'ACTIVE',
            employment_type: 'PERMANENT',
        }
    );

    }catch(err){
        console.log(err.message)
    }


   //1 SELECT first_name || ' ' || last_name AS full_name, email, salary FROM employees;

     const emp1 = employees.map((e) =>({
    fullName: `${e.first_name ?? ''} ${e.last_name}`.trim(),
    email: e.email,
    salary: e.salary}));

    //2 SELECT * FROM employees WHERE salary > 120000;
    const salaryFilter = employees.filter((e)=> e.salary > 20_000)
    

    //3 SELECT * FROM employees WHERE department_id = 2 
    // AND employment_status = 'ACTIVE' AND salary 
    //BETWEEN 140000 AND 160000;
    const departmentIdFilter = employees.filter((e)=>e.department_id === 2 
    && e.employment_status ==='ACTIVE' 
    && e.salary > 14_000 
    && e.salary < 16_000);
    
    //4 SELECT * FROM employees WHERE manager_id IS NULL;
    const managerIdNullFilter = employees.filter((e)=> e.manager_id === null);
    
    
    //5 SELECT * FROM employees ORDER BY salary DESC, last_name ASC;
    const sortEmployeesBySalary = employees.toSorted((a, b) => b.salary - a.salary 
    || a ||a.last_name.localeCompare(b.last_name));


    //6 SELECT * FROM employees ORDER BY employee_id LIMIT 3 OFFSET 3;
    const employeePagination = (limit, offset) => {
    return employees
           .toSorted((a, b) => a.employeeId - b.employeeId)
           .slice(offset, offset + limit);

    }; 


//7 SELECT MAX(salary) FROM employees;
// SELECT * FROM employees WHERE salary = (SELECT MAX(salary) FROM
// employees);

    const maxSalary = Math.max(
    ...employees.map((e) => e.salary)
);  
const employeeMaxSalary = employees.filter(
    (e) => e.salary === maxSalary
);
console.log(employeeMaxSalary);


//8
// SELECT COUNT(*), SUM(salary), AVG(salary) FROM employees WHERE
// employment_status = 'ACTIVE';

const activeEmployees = employees.filter(
    (e) => e.employment_status === 'ACTIVE'
);

// COUNT(*)
const totalEmployees = activeEmployees.length;

// SUM(salary)
const totalSalary = activeEmployees.reduce(
    (total, e) => total + e.salary, 0
);

// AVG(salary)
const averageSalary = totalSalary / totalEmployees;

console.log({totalEmployees, totalSalary, averageSalary});




