let marks = [10,20,30];
let joined =marks.join('$');
console.log(joined);

let backup =[...marks].reverse();
console.log(backup)
let reversed= marks.reverse();
console.log(reversed)

// reverse method mutates the array and returns a reference the same array
// for diff array use spread operator ...

console.log("---------------")
let data = [1,17,65,3,21,100];
let sorted  =data.sort();
console.log(sorted)

//default sorting is lexicographic like 1,111,1111,21,22,3,33

// asc sorting
let ascSorted = data.sort((a,b)=>a-b);
console.log(ascSorted)


// desc sorted 
let descSorted = data.sort((a,b)=>b-a);
console.log(descSorted)

console.log("*************")
data.sort(function(a,b){
    return a-b;
})
console.log(data)