// epsilon for precision in decimal numbers

console.log(0.1+0.2);
console.log(Number.EPSILON)
console.log(Math.abs(0.1+0.2)<Number.EPSILON);

// bigint for big numbers

console.log("5"-2);
console.log("aa"-2);
console.log(NaN===NaN);

// NaN can not be equal to Nan as it comes from illegal operation

console.log(10/0)
console.log(-10/0)