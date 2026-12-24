/* null and undefined are mostly same with meaning "No data". The diff is JS automatically
 provided undefined and null we need to give explicitly. 
 Also - data type of undefined is undefined but data type of null is object which is a bug in JS
 */

 let username = null;
 console.log(username)
 console.log(typeof username)
 let data;
 console.log(data)
 console.log(username == data) // loose equality check where it does not check data type 
 console.log(username === data) // strict equality check where it checks value and data type too