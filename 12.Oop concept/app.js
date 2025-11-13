class Person {
    static s = 20;
    name;
    surname;
    id;

    constructor(name, surname, id) {
        this.name = name;
        this.surname = surname;
        this.id = id;
    }

    getName() {
        return this.name;
    }

    getSurname() {
        return this.surname;
    }

    getId() {
        return this.id;
    }

    toString() {
        return `Name: ${this.getName()} Surname: ${this.getSurname()} Id: ${this.getId()}`;
    }

    static printJava(a) {
        console.log(a);
    }

    greet(word) {
        console.log(word);
    }

}
Person.printJava("hi");
console.log(Person.s);

class Student extends Person {
    grade;

    constructor(name, surname, id, grade) {
        super(name, surname, id);
        this.grade = grade;
    }

    toString() {
        return `Name: ${this.getName()} Surname: ${this.getSurname()} Id: ${this.getId()} Grade: ${this.grade}`;
    }

    greet() {
        console.log(super.greet("sa"));
    }
}


let person = new Person();
let student = new Student("Vusal", "Adadov", 1, "A");

person.greet("hello")
student.greet()

console.log(student.toString());




function declare(number) {
    console.log(`P:${number}`);
}
declare(2);



