/* Three loops - 
   1. for loop
   2. for of
   3. for in
   4. forEach
   */

let usernames = ["Rupesh", "Kajol", "Raj"];
for (let i = 0; i < usernames.length; i++) {
    console.log(usernames[i])
}

for (u of usernames) {
    console.log(u);
}

for (u in usernames) {
    console.log(u)
}
// for in gives indexs and is useful in case of objects to fetch keys

let data = { fname: "Rupesh", age: "30", city: "Delhi" };
for (let d in data) {
    console.log(d + " " + data[d]);
}

usernames.forEach(function (user) {
    console.log(user)
})
usernames.forEach(function (user, index) {
    console.log(`${user} ${index}`)
}

)
console.log("--------------")
usernames.forEach(user=>console.log(user))