//
//1.	สร้างอาเรย์ employees: Employee[ ] กำหนดข้อมูลของพนักงานอย่างน้อย 3 คน 
//o	ประกาศ Employee เป็น Interface
//o	ประกาศตัวแปรใน Employee มีข้อมูล: id, name, position, salary
//o	เขียนฟังก์ชัน findEmployeeByName
//o	แสดงผลข้อมูลพนักงานทั้งหมด
//o	แสดงผลการค้นหาพนักงาน
////
type Employee = {
    id: number;
    name: string;
    position: string;
    salary: number;
};
const employees: Employee[] = [
    { id: 1, name: "Rick", position: "Software Engineer", salary: 60000 },
    { id: 2, name: "Morty", position: "Project Manager", salary: 80000 },
    { id: 3, name: "Summer", position: "UX Designer", salary: 70000 }
];

function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(employee => employee.name === name);
}
console.log("พนักงานทั้งหมด")
employees.forEach(employee => {
    console.log(`ID: ${employee.id}, Name: ${employee.name}, Position: ${employee.position}, Salary: ${employee.salary}`);
});
console.log("\nการค้นหาพนักงาน");
const searchName = "Jane Smith";
const foundEmployee = findEmployeeByName(searchName);
if (foundEmployee) {
    console.log(`พบพนักงาน: ID: ${foundEmployee.id}, Name: ${foundEmployee.name}, Position: ${foundEmployee.position}, Salary: ${foundEmployee.salary}`);
} else {
    console.log(`ไม่พบพนักงานที่ชื่อ ${searchName}`);
}