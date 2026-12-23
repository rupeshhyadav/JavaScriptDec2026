// let variables can not be redeclared in the same scope, but they can be reassigned.
let x=10;
x=20;
console.log(x); // Output: 20
if(true){
    let y=20;
}
//console.log(y);


const PI=3.14;
if(true){
    const z=10;
}
console.log(z);
console.log(PI);

//const can not be re-assigned and it is used for fixed values, it also has block level scope like let