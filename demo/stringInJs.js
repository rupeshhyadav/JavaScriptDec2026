let fname = `Rupesh`;
console.log(`The first name is ${fname}`);
let x = "Rupesh";
let y= "Rupesh";
let z = "Rup"+"esh"
let a = new String(`Rupesh`);
console.log(x===y)
console.log(x===z)
console.log(a);
console.log(x===a);
console.log(a.valueOf);

/* String is immutable because it points to same type of value in heap memory
   Any modification in the string will create a new string
*/