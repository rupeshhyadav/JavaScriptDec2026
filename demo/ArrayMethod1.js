

let marks=["10","20","30","40"];
let newmarks=marks.push("50");
console.log(newmarks)
console.log(marks);

let marks2= marks.pop();
console.log(marks2);

let marks3= marks.shift();
console.log(marks3)
console.log(marks);

let marks4= marks.unshift();
console.log(marks4);
console.log(marks);

let usernames = ["Rupesh","Kajol","Raj"];
let newLength = usernames.unshift("Deepak");
console.log(usernames)

let isExist = usernames.includes("qaq");
console.log(isExist)

let reversedUsernames = usernames.reverse();
console.log(reversedUsernames);
/* push - add new element at the last and returns new length
   pop - removes element from the last and returns the array
   shift - removes the element at the first and returns the array
   unshift - adds new element at the first and returns new length
   */