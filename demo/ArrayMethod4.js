let arr1 = [10, 20, 40, 400]
let result = arr1.filter(x => x > 20)
console.log(result)

let arr2 = [
    { fname: "Rupesh", age: 20, salary: 1000 },
    { fname: "Kajol", age: 30, salary: 1200 },
    { fname: "Raj", age: 10, salary: 1500 }
]
console.log(arr2.filter(d=>d.salary>10000))
// filter returns the object array

console.log(arr2.findIndex(u=>u.age==30));
// findIndex returns index