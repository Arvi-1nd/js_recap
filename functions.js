
const add = n => n * n;


//Constructor function

function Person(name, age) {
    this.name = name;
    this.age = age;

}

const user = new Person("neha", 22)
console.log(user.name)


const person = {
    name: "Alice",
    greet() {
        console.log(`Hello, my name is ${this.name}`);
    },
};

person.greet()