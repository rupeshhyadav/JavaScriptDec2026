/*
    Objects in JS is more like a HashMap in Java because it works on Key and Value
    Even arrays in JS are object
    We can use number, boolean, string, array, function, nested object inside an object
    To iterate / traverse through an object - we have to use for in method ( of method can not be used it is for arrays)
    We can not have multiple keys in JS object, if it finds same key it will update that value
    Multiple ways to create Object in JS - 
      1. Object literal
      2. Object constructor ( new Object())
      3. Object.create() method - it uses prototype to use any existing object (more like Inheritance)
      4. Object of a Class
*/

// object creation using literal

let data1 = {
    fname: "Rupesh",
    age: 30,
    city: "Blore",
    marks: [10, 10, 20, 30],
    Address:
        { add1: "Aban", add2: "B block" },
    greet: function () {
        console.log("Hello Rupesh")
    }

}
console.log(data1);
console.log(data1.marks[1]);
data1.greet();

for (let k in data1) {
    console.log(k, ':', data1[k])
}

// object creation using construtor - 
let student = new Object();
console.log(student);
student.fullname="Rupesh Yadav"
console.log(student)

//object creation using create method
console.log("Object using create method")
let person = Object.create(student);
console.log(Object.getPrototypeOf(person))
person.job="Engineer";
console.log(person)

let data2 = Object.create(null);
console.log(data2)