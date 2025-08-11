class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    public getId(): number {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public setName(newName: string): void {
        this.name = newName;
    }
}

let allStudents: Student[] = [];

class Classroom {
    private students: Student[] = [];

    public showStudents(): void {
        if (this.students.length === 0) {
            console.log("Lớp hiện chưa có học sinh nào.");
            return;
        }
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach(student => {
            console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
        });
    }

    public addStudent(student: Student): void {
        this.students.push(student);
    }

    public filterStudent(id: number): Student[] {
        return this.students.filter(student => student.getId() === id);
    }

    public addStudentInClass(studentId: number): void {
        const index = allStudents.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1);
        } else {
            console.log(`Không tìm thấy học sinh có ID = ${studentId} trong danh sách tất cả học sinh.`);
        }
    }

    public removeStudent(id: number): void {
        const index = this.students.findIndex(s => s.getId() === id);
        if (index !== -1) {
            allStudents.push(this.students[index]);
            this.students.splice(index, 1);
            console.log(`Đã xóa học sinh ID=${id} khỏi lớp và đưa lại vào danh sách tất cả học sinh.`);
        } else {
            console.log(`Không tìm thấy học sinh có ID=${id} trong lớp.`);
        }
    }

    public editStudent(id: number, newName: string): void {
        const student = this.students.find(s => s.getId() === id);
        if (student) {
            student.setName(newName);
            console.log(`Đã cập nhật tên học sinh ID=${id} thành "${newName}".`);
        } else {
            console.log(`Không tìm thấy học sinh có ID=${id} trong lớp.`);
        }
    }
}

allStudents.push(new Student(1, "An"));
allStudents.push(new Student(2, "Bình"));
allStudents.push(new Student(3, "Cường"));
allStudents.push(new Student(4, "Dũng"));
allStudents.push(new Student(5, "Hà"));
allStudents.push(new Student(6, "Lan"));
const classA = new Classroom();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
console.log("=== Lớp A ban đầu ===");
classA.showStudents();
classA.removeStudent(2);
console.log("=== Lớp A sau khi xóa ID=2 ===");
classA.showStudents();
console.log(" Danh sách allStudents sau khi xóa ");
console.log(allStudents);
classA.editStudent(1, "Anh Tuấn");
console.log(" Lớp A sau khi đổi tên ID=1 ");
classA.showStudents();
