class Human {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}   

class Man extends Human {
    constructor(name, age) {
        super(name, age);
    }

    work() {
        console.log(`${this.name} is working.`);
    }
    }

    const man1 = new Man('John', 30);
    man1.greet();
    man1.work();
    

