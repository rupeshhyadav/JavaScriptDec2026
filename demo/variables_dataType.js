var fname = "Rupesh";
console.log(fname);


//Data Types in JavaScript
// number,string, boolean,null,undefined,symbol, bigint
// Object is reference data type
let age = 25;
let lname = 'Rupesh';
let isActive = true;
let isNull = null;
let data = undefined;
let accountNumber = 273464646363636363n;
let userId = Symbol("@");

console.log(age);
console.log(lname);
console.log(isActive);
console.log(isNull);
console.log(data);
console.log(accountNumber);
console.log(userId);

console.log(typeof age);
console.log(typeof lname);
console.log(typeof isActive);
console.log(typeof isNull);
console.log(typeof data);
console.log(typeof accountNumber);
console.log(typeof userId); 

// Note - in case of null, typeof operator returns object which is a bug in JavaScript. It should return null but it returns object.

let marks = [90,65,78,88,97]
console.log(marks);
console.log(typeof marks); // object

let userOrder = {id:10,orderid:2333,product:"Mobile",price:20000};
console.log(userOrder);
console.log(typeof userOrder); // object
console.log(userOrder.price);