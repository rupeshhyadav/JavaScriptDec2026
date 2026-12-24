let no1 = 100;
let no2 = 10n;
console.log(no1+no2);
console.log(BigInt(no1)+no2);
/* Cannot mix BigInt and other types, use explicit conversions
   BigInt can not be precised in case of big numbers
   BigInt always return whole number, to get decimal precision we have to use number data type
*/
