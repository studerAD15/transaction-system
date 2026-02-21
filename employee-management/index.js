const readline = require("readline");
const fs = require("fs");
const path = require("path");

const dataFile = path.join(__dirname, "employees.json");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
function loadEmployees() {
  if (fs.existsSync(dataFile)) {
    return JSON.parse(fs.readFileSync(dataFile, "utf-8"));
  }
  return [];
}
function saveEmployees(employees) {
  fs.writeFileSync(dataFile, JSON.stringify(employees, null, 2));
}
function showMenu() {
  console.log("\nEmployee Management System");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Select an option: ", handleMenu);
}
function addEmployee() {
  rl.question("Employee Name: ", name => {
    rl.question("Position: ", position => {
      rl.question("Salary: ", salary => {
        if (!name || !position || isNaN(salary)) {
          console.log("Invalid input!");
          return showMenu();
        }

        const employees = loadEmployees();

        const employee = {
          id: Date.now(),
          name,
          position,
          salary: Number(salary)
        };

        employees.push(employee);
        saveEmployees(employees);

        console.log("Employee added successfully!");
        showMenu();
      });
    });
  });
}
function listEmployees() {
  const employees = loadEmployees();

  console.log("\nEmployee List:");
  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    employees.forEach(emp => {
      console.log(
        `ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: $${emp.salary}`
      );
    });
  }

  console.log(`Total employees: ${employees.length}`);
  showMenu();
}
function updateEmployee() {
  const employees = loadEmployees();

  rl.question("Enter Employee ID to update: ", id => {
    const emp = employees.find(e => e.id == id);

    if (!emp) {
      console.log("Employee not found!");
      return showMenu();
    }

    rl.question("New Name: ", name => {
      rl.question("New Position: ", position => {
        rl.question("New Salary: ", salary => {
          if (name) emp.name = name;
          if (position) emp.position = position;
          if (!isNaN(salary)) emp.salary = Number(salary);

          saveEmployees(employees);
          console.log("Employee updated successfully!");
          showMenu();
        });
      });
    });
  });
}
function deleteEmployee() {
  let employees = loadEmployees();

  rl.question("Enter Employee ID to delete: ", id => {
    const newList = employees.filter(e => e.id != id);

    if (employees.length === newList.length) {
      console.log("Employee not found!");
    } else {
      employees = newList;
      saveEmployees(employees);
      console.log("Employee deleted successfully!");
    }

    showMenu();
  });
}
function handleMenu(choice) {
  switch (choice) {
    case "1":
      addEmployee();
      break;
    case "2":
      listEmployees();
      break;
    case "3":
      updateEmployee();
      break;
    case "4":
      deleteEmployee();
      break;
    case "5":
      console.log("Exiting...");
      rl.close();
      break;
    default:
      console.log("Invalid option!");
      showMenu();
  }
}
showMenu();
