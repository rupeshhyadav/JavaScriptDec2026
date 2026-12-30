// this keyword in JS is used to represent current object property

let user = {
    name: "Rupesh",
    age: 38,
    greet: function () {
        console.log('hello', this.name);
    }
}
let user2 = {
    name: "Kajol",
    age: 32,
    greet: function () {
        console.log('hello', this.name);
    }
}

user.greet();
user2.greet();