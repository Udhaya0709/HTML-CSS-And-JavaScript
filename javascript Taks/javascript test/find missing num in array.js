function findMissingNumber(arr) {
  let n = arr.length + 1; 
  let total = (n * (n + 1)) / 2;
  let sum = arr.reduce((a, b) => a + b, 0);
  return total - sum;
}

// Example
console.log(findMissingNumber([1, 2, 4, 5, 6]));