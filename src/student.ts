//2.	สร้างคลาส Student, Course
//o	Course มีข้อมูล(property): ชื่อวิชา, เกรด(number)
//o	Student มีข้อมูล(property): studentID, name, Course[ ]   (1 คนมีหลายรายวิชา)
//o	สร้าง Constructor ของทั้ง 2 Class
//o	ใน Student มี method การทำงาน
//	addCourse: เพิ่มรายวิชาใหม่เข้าไปใน Array
//	getAverage: คำนวณเกรดเฉลี่ยรวม
//o	การทำงานหลัก 
//	ให้กำหนดข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
//	แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย
//	เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา
//	แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย

class Course {
    name: string;
    grade: number;

    constructor(name: string, grade: number) {
        this.name = name;
        this.grade = grade;
    }
}

class Student {
    studentID: string;
    name: string;
    courses: Course[];

    constructor(studentID: string, name: string) {
        this.studentID = studentID;
        this.name = name;
        this.courses = [];
    }

    addCourse(course: Course): void {
        this.courses.push(course);
    }

    getAverage(): number {
        if (this.courses.length === 0) return 0;
        let sum = this.courses.reduce((acc, c) => acc + c.grade, 0);
        return sum / this.courses.length;
    }

}


let students: Student[] = [
    new Student("S001", "สมชาย"),
    new Student("S002", "สมหญิง"),
    new Student("S003", "อนันต์")
];

// กำหนดข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
students[0].addCourse(new Course("คณิตศาสตร์", 3.5));
students[0].addCourse(new Course("วิทยาศาสตร์", 3.0));
students[0].addCourse(new Course("ภาษาอังกฤษ", 2.5));
students[0].addCourse(new Course("ประวัติศาสตร์", 3.0));

students[1].addCourse(new Course("คณิตศาสตร์", 4.0));
students[1].addCourse(new Course("วิทยาศาสตร์", 3.5));
students[1].addCourse(new Course("ภาษาอังกฤษ", 3.0));
students[1].addCourse(new Course("ศิลปะ", 3.5));

students[2].addCourse(new Course("คณิตศาสตร์", 2.5));
students[2].addCourse(new Course("วิทยาศาสตร์", 2.0));
students[2].addCourse(new Course("ภาษาอังกฤษ", 3.0));
students[2].addCourse(new Course("พละศึกษา", 4.0));

// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมเกรดเฉลี่ย
console.log("ข้อมูลนักศึกษาก่อนเพิ่มวิชาใหม่:");
students.forEach(s => {
    console.log(`รหัสนักศึกษา: ${s.studentID}, ชื่อ: ${s.name}`);
    console.log("รายวิชา:");
    s.courses.forEach(c => {
        console.log(`   - ${c.name}: ${c.grade}`);
    });
    console.log(`เกรดเฉลี่ย: ${s.getAverage().toFixed(2)}\n`);
});

// เพิ่มรายวิชาใหม่ คนละ 1 วิชา
students[0].addCourse(new Course("เศรษฐศาสตร์", 3.5));
students[1].addCourse(new Course("ดนตรี", 4.0));
students[2].addCourse(new Course("การเขียนโปรแกรม", 3.5));

// แสดงผลข้อมูลนักศึกษาหลังเพิ่มวิชา
console.log("ข้อมูลนักศึกษาหลังเพิ่มวิชาใหม่:");
students.forEach(s => {
    console.log(`รหัสนักศึกษา: ${s.studentID}, ชื่อ: ${s.name}`);
    console.log("รายวิชา:");
    s.courses.forEach(c => {
        console.log(`   - ${c.name}: ${c.grade}`);
    });
    console.log(`เกรดเฉลี่ย: ${s.getAverage().toFixed(2)}\n`);
});
