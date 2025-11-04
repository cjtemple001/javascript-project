//find maximum and minimum 
// Find Maximum Value
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum Value
function findMin(arr) {
  return Math.min(...arr);
}


console.log(findMax([3, 7, 2, 9, 4])); 
console.log(findMin([3, 7, 2, 9, 4]));


//sum of an array

function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}


console.log(sumArray([1, 2, 3, 4, 5])); 


//filter array
function filterArray(arr, condition) {
  return arr.filter(condition);
}


console.log(filterArray([3, 7, 2, 9, 4], num => num > 5)); 



