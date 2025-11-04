//factorial
function factorial(n) {
  if (n < 0) {
    return undefined; // factorial is not defined for negative numbers
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}


console.log(factorial(5)); 

//prime number check
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) {
      return false;
    }
  }
  return true;
}


console.log(isPrime(7));  
console.log(isPrime(8)); 

//Fibonacci Sequence
function fibonacci(n) {
  const seq = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) {
      seq.push(0);
    } else if (i === 1) {
      seq.push(1);
    } else {
      seq.push(seq[i - 1] + seq[i - 2]);
    }
  }
  return seq;
}


console.log(fibonacci(6)); 



