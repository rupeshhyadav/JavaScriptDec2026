let data = [10, 11, 12, 13, 14, 15];
let slicedData = data.slice(1, 3);
console.log(data);
console.log(slicedData);
/* first param takes index to start and second param takes - how many elements to be sliced,
 it won't include last element in second param
*/

let negData = data.slice(-3);
console.log(negData)

// splice is used for three operations - remove, insert and replace --it mutates the same array
console.log("--------------")

let arr1 = [10, 100, 13, 17, 189, 102, 50];
arr1.splice(0, 2); // start from 0 index and remove two items
console.log(arr1);
//[ 13, 17, 189, 102, 50 ]
arr1.splice(1, 0, "Rupesh"); // add Rupesh at first index
console.log(arr1)

arr1.splice(1, 3, "Hey");// starting from first index replace three elements with "Hey"
console.log(arr1);


/* Map in arrays is used to tranform the data*/
let prices = [300, 233, 3344, 129];
let gstPrices = prices.map(x => x * 1.18);
console.log(prices);
console.log(gstPrices);

let newPrices = prices.map(function (y) {
    return y * 1.18;
})
console.log(newPrices);