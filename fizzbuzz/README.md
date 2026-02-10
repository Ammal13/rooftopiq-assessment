# FizzBuzz

## Overview
This project implements the classic FizzBuzz programming challenge. The program prints numbers from 1 to 100, but for multiples of 3, it prints "Fizz" instead of the number, for multiples of 5, it prints "Buzz", and for numbers that are multiples of both 3 and 5, it prints "FizzBuzz".

## How to Run

### Prerequisites
- Node.js installed on your system (download from [nodejs.org](https://nodejs.org/))

### Running the Script

1. **Navigate to the project directory:**
   ```bash
   cd c:\rooftopiq-assessment\fizzbuzz
   ```

2. **Run the script using Node.js:**
   ```bash
   node fizzbuzz.js
   ```

3. **Expected Output:**
   The script will print numbers from 1 to 100 with the following substitutions:
   - Numbers divisible by 3: "Fizz"
   - Numbers divisible by 5: "Buzz"
   - Numbers divisible by both 3 and 5: "FizzBuzz"
   - All other numbers: the number itself

   Example output:
   ```
   1
   2
   Fizz
   4
   Buzz
   Fizz
   7
   8
   Fizz
   Buzz
   11
   Fizz
   13
   14
   FizzBuzz
   ...
   ```

## Thought Process

### Problem Analysis
The FizzBuzz problem is a classic programming exercise that tests:
- Loop control structures
- Conditional logic
- Modulo operations for divisibility checking
- Order of condition evaluation

### Alternative Approaches Considered

1. **String Concatenation Approach:**
   ```javascript
   for (let i = 1; i <= 100; i++) {
       let output = '';
       if (i % 3 === 0) output += 'Fizz';
       if (i % 5 === 0) output += 'Buzz';
       console.log(output || i);
   }
   ```
   - **Pros:** More concise, eliminates the need for checking both conditions separately
   - **Pros:** Easily extensible for additional divisibility rules (e.g., "Jazz" for 7)
   - **Cons:** Slightly less readable for beginners
   - **Cons:** Creates empty strings that are discarded

2. **Ternary Operator Approach:**
   ```javascript
   for (let i = 1; i <= 100; i++) {
       console.log(
           i % 15 === 0 ? 'FizzBuzz' :
           i % 3 === 0 ? 'Fizz' :
           i % 5 === 0 ? 'Buzz' :
           i
       );
   }
   ```
   - **Pros:** Very concise, single expression
   - **Pros:** Uses `i % 15` optimization for checking both 3 and 5
   - **Cons:** Can be harder to read and debug for beginners
   - **Cons:** Nested ternaries can become confusing

3. **Array/Lookup Table Approach:**
   ```javascript
   for (let i = 1; i <= 100; i++) {
       const outputs = [];
       if (i % 3 === 0) outputs.push('Fizz');
       if (i % 5 === 0) outputs.push('Buzz');
       console.log(outputs.join('') || i);
   }
   ```
   - **Pros:** Highly extensible and scalable
   - **Pros:** Separates concerns (checking vs. output)
   - **Cons:** Overhead of array creation and joining
   - **Cons:** Overkill for this simple problem

### Chosen Approach: If-Else Chain

I chose the **traditional if-else chain approach** for the following reasons:

1. **Clarity and Readability:**
   - The logic is explicit and easy to understand at a glance
   - Each condition is clearly separated and documented
   - Perfect for educational purposes and code reviews

2. **Explicit Condition Ordering:**
   - Checking `i % 3 === 0 && i % 5 === 0` first ensures correct handling of numbers divisible by both
   - The order of conditions is critical and clearly visible
   - Prevents the bug where 15 would print "Fizz" instead of "FizzBuzz"

3. **Beginner-Friendly:**
   - Uses fundamental programming concepts (loops, conditionals, modulo)
   - Easy to debug and step through
   - Clear control flow without advanced JavaScript features

4. **Performance:**
   - While not the most concise, it's perfectly efficient for this use case
   - No unnecessary object/array creation
   - Direct console output without intermediate string operations

5. **Maintainability:**
   - Easy to modify or extend if requirements change
   - Comments can be added to each branch for documentation
   - Clear separation of each case

### Key Implementation Details

- **Loop Range:** Uses `i <= 100` to include 100 in the output
- **Condition Order:** Checks the combined condition (divisible by both 3 and 5) first to avoid incorrect output
- **Modulo Operator:** Uses `%` to check divisibility (remainder of 0 means divisible)
- **Function Encapsulation:** Wraps the logic in a `fizzBuzz()` function for reusability and organization

## Code Structure

```
fizzbuzz/
├── fizzbuzz.js    # Main implementation file
└── README.md      # This file
```

## Learning Outcomes

This exercise demonstrates:
- Basic loop control with `for` loops
- Conditional logic with `if-else` statements
- Modulo arithmetic for divisibility testing
- Importance of condition ordering in logic chains
- Function definition and invocation in JavaScript
- Console output in Node.js

## License

This is a coding exercise for educational purposes.
