// reduce is used for accumulation using a call back function resulting in a single output value
let marks = [10, 30, 20, 100, 34]
let result = marks.reduce(function (acc, num) {
    return acc = acc + num;

},0);
console.log(result);

let result2= marks.reduce((acc,num)=>{
    return acc=acc+num;
},0)
console.log(result2);

let a = [10,20,30];
let b = [12,14,15];
let c = [80,16];
let result3=a.concat(b,c);
console.log(result3);
// concat does not mutute existing array

// one more way to merge arrays

console.log([...a,...b,...c]);
console.log([...b,...c,...a]);
