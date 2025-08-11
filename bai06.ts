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
}
allStudents.push(new Student(1, "An"));
allStudents.push(new Student(2, "Bình"));
allStudents.push(new Student(3, "Cường"));
allStudents.push(new Student(4, "Dũng"));
allStudents.push(new Student(5, "Hà"));
allStudents.push(new Student(6, "Lan"));
const classA = new Classroom();
const classB = new Classroom();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);

console.log("Class A");
classA.showStudents();

console.log("Class B");
classB.showStudents();

console.log(" Danh sách học sinh còn lại ngoài lớp ");
console.log(allStudents);
