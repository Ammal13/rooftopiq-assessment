//fizzbuzz.js

//Create a function that prints numbers from 1 to 100
function fizzBuzz() {
    // Loop from 1 to 100
    for (let i = 1; i <= 100; i++) {
        // Check for both 3 and 5 first
        if (i % 3 === 0 && i % 5 === 0) {
            // Print "FizzBuzz" if divisible by both 3 and 5
            console.log("FizzBuzz");
        } 
        // Check for 3
        else if (i % 3 === 0) {
            // Print "Fizz" if divisible by 3
            console.log("Fizz");
        } 
        // Check for 5
        else if (i % 5 === 0) {
            // Print "Buzz" if divisible by 5
            console.log("Buzz");
        } 
        // Print the number if none of the above
        else {
            // Print the number if not divisible by 3 or 5
            console.log(i);
        }
    }
}
// Execute the function
fizzBuzz();