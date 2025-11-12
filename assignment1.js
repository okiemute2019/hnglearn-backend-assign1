class Person {
    constructor(firstName,lastName,age,height,nickname){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.height = height;
        this.nickname = nickname;
    }
   introduce(){
        console.log(`Hi, my name is ${this.firstName} ${this.lastName} and I am ${this.age} years old`);
    }
}

class Student extends Person {
    static studentList = [];
    constructor(firstName,lastName,age,studentId){
        
        super(firstName,lastName,age);
        this.studentId = studentId;
        const studentItem = {
            "firstName" : this.firstName,
            "lastName" : this.lastName,
            "age" : this.age,
            "studentId" : this.studentId
        }
        Student.studentList.push(studentItem);
    }
    
    displayStudents(studentList){
        console.log(studentList);
    }

    displayStudentById(studId,studentList){
        let selectStudent = studentList.filter((student) => {
        return student.studentId === studId;
        });
        console.log(selectStudent);
    }

    displayStudentByAge(age,studentList){
        let selectStudent = studentList.filter((student) => {
        return student.age > age;
        });
        console.log(selectStudent);
    }

    study(){
        console.log(`${this.firstName} ${this.lastName} is studying hard for exams`);
    }

    introduce(){
        console.log(`Hi, my name is ${this.firstName} ${this.lastName} and I am ${this.age} years old. My student ID is ${this.studentId}`);
    }
}

const person1 = new Person("Angel","Gabriel",20,"4.5ft","angie");
const student1 = new Student("Mary","Jane",25,"STU001");
const student2 = new Student("Adam","Cook",28,"STU002");
const student3 = new Student("Mark","Angel",23,"STU003");
const allStudents = Student.studentList;

student1.introduce();
student1.study();

student2.introduce();
student2.study();

student3.displayStudents(allStudents);

student3.displayStudentById("STU002",allStudents);

student3.displayStudentByAge(23,allStudents);
