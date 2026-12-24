/*s
    JS uses type coercion - automatic conversion of values from one data type to another
*/

if("rupesh"){
    console.log("hello");
}

/* falsy values - empty string, 0, -0, null, undefined, On(bigint 0),false,NAN */

console.log(Boolean(0));
console.log(Boolean(9));
console.log(Boolean(""));
console.log(Boolean([]));
console.log(!"rupesh");
console.log(!!"rupesh");