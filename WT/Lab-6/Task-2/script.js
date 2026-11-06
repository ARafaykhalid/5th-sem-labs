function classifyNumber(num) {
  if (num > 0) {
    // Check whether the positive number is even or odd
    if (num % 2 === 0) {
      return num + " is Positive and Even.";
    } else {
      return num + " is Positive and Odd.";
    }
  } else if (num < 0) {
    // Check whether the negative number is even or odd
    if (num % 2 === 0) {
      return num + " is Negative and Even.";
    } else {
      return num + " is Negative and Odd.";
    }
  } else if (num === 0) {
    return num + " is Zero.";
  } else {
    return "Invalid number.";
  }
}

console.log("===== Number Classification Results =====");

console.log(classifyNumber(10));
console.log(classifyNumber(-7));
console.log(classifyNumber(0));
console.log(classifyNumber(15));
console.log(classifyNumber(-8));
console.log(classifyNumber(4));
