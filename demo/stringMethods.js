let myemail = "abc11@gmail.com";
console.log(myemail.length);
let data1 = myemail.toUpperCase();
console.log(data1);
console.log(myemail.includes("@we"));
console.log(myemail.indexOf("@"));
let data2= myemail.slice(0,6);
let data4= myemail.slice(-3);
console.log(data4);
console.log(data2);
let data3=myemail.substring(4,8);
console.log(data3);

/* only diff between slice and substring is that slice accepts -negative index also */
