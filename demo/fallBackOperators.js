let username=0;
console.log(username);

/* there are two fallback operators which are used for default values
   if something is not passed correctly - || and ??
   || takes care of all 8 falsy values
   ?? takes care of only null and undefined
   */
  console.log(username || "rupesh")
  console.log(username ?? "rupesh")
