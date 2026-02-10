//is_even.js

//function that takes one parameter and returns true if the number is even and false if the number is odd
function isEven(num) {
    //check if the number is even
    if (num % 2 === 0) {
        return true;
    }
    //if the number is odd
    else {
        return false;
    }
}

//test cases
console.log(isEven(4)); // expected output: true
console.log(isEven(5)); // expected output: false
console.log(isEven(1)); // expected output: false
console.log(isEven(2)); // expected output: true
console.log(isEven(3)); // expected output: false

