# Count Digit - Counting Occurrences of a Specific Digit

## Overview
This project contains a JavaScript function that counts the number of times the digit `3` appears in a given number.

## Problem Statement
Write a function that counts the number of 3's in a given number.

**Example:**
- Input: `39532` → Output: `2` (two 3's)
- Input: `34533` → Output: `3` (three 3's)
- Input: `12345` → Output: `1` (one 3)
- Input: `67551` → Output: `0` (no 3's)

---

## How to Run

### Prerequisites
- **Node.js** installed on your system ([Download Node.js](https://nodejs.org/))
- A terminal or command prompt

### Running the Script

1. **Navigate to the project directory:**
   ```bash
   cd c:\rooftopiq-assessment\count_digit
   ```

2. **Run the script using Node.js:**
   ```bash
   node count_digit.js
   ```

3. **Expected Output:**
   ```
   2
   1
   0
   3
   ```

### Testing with Custom Values
To test with your own values, you can either:
- Modify the test cases at the bottom of `count_digit.js`
- Use Node.js REPL:
  ```bash
  node
  > .load count_digit.js
  > count_digit_three(123333)
  4
  ```

---

## Thought Process & Solution Approach

### Understanding the Problem
The task requires counting how many times a specific digit (3) appears in a number. This is a string manipulation problem disguised as a number problem.

### Alternative Approaches Considered

#### **Approach 1: String Conversion with Loop (CHOSEN)**
```javascript
function count_digit_three(n) {
    const numStr = n.toString();
    let count = 0;
    for (let i = 0; i < numStr.length; i++) {
        if (numStr[i] === '3') {
            count++;
        }
    }
    return count;
}
```

**Pros:**
- ✅ Clear and readable
- ✅ Easy to understand for beginners
- ✅ Explicit iteration makes debugging simple
- ✅ Works with both positive and negative numbers
- ✅ O(n) time complexity where n is the number of digits

**Cons:**
- ❌ More verbose than functional approaches
- ❌ Uses manual loop instead of built-in methods

---

#### **Approach 2: String Split and Filter**
```javascript
function count_digit_three(n) {
    return n.toString().split('3').length - 1;
}
```

**Pros:**
- ✅ Very concise (one-liner)
- ✅ Clever use of split behavior
- ✅ Same O(n) time complexity

**Cons:**
- ❌ Less intuitive - requires understanding of how split works
- ❌ Creates unnecessary intermediate arrays
- ❌ Harder to debug or modify for different digits
- ❌ Not immediately clear to someone reading the code

---

#### **Approach 3: Regular Expression with Match**
```javascript
function count_digit_three(n) {
    const matches = n.toString().match(/3/g);
    return matches ? matches.length : 0;
}
```

**Pros:**
- ✅ Functional and concise
- ✅ Flexible - easy to modify regex for different patterns
- ✅ Idiomatic JavaScript

**Cons:**
- ❌ Requires null check (match returns null if no matches)
- ❌ Regex might be overkill for simple digit counting
- ❌ Slightly less performant than simple iteration

---

#### **Approach 4: Array Filter Method**
```javascript
function count_digit_three(n) {
    return n.toString().split('').filter(char => char === '3').length;
}
```

**Pros:**
- ✅ Functional programming style
- ✅ Readable and declarative
- ✅ Easy to modify for different conditions

**Cons:**
- ❌ Creates two intermediate arrays (split and filter)
- ❌ More memory overhead
- ❌ Slightly less performant

---

#### **Approach 5: Mathematical Approach (Modulo)**
```javascript
function count_digit_three(n) {
    let count = 0;
    n = Math.abs(n); // Handle negative numbers
    while (n > 0) {
        if (n % 10 === 3) {
            count++;
        }
        n = Math.floor(n / 10);
    }
    return count;
}
```

**Pros:**
- ✅ No string conversion needed
- ✅ Pure mathematical approach
- ✅ Educational value for understanding number manipulation

**Cons:**
- ❌ More complex logic
- ❌ Harder to read and understand
- ❌ Not significantly more performant
- ❌ Requires special handling for negative numbers

---

### Why I Chose Approach 1 (String Conversion with Loop)

I selected the **string conversion with explicit loop** approach for the following reasons:

1. **Clarity and Readability**: The code is self-documenting. Anyone reading it can immediately understand what's happening at each step.

2. **Maintainability**: If requirements change (e.g., count a different digit, count multiple digits, or add additional logic), this approach is easiest to modify.

3. **Educational Value**: For an assessment, showing clear understanding of fundamental programming concepts (loops, conditionals, type conversion) is valuable.

4. **Debugging**: With explicit steps, it's easy to add console.logs or breakpoints to trace execution.

5. **Balance**: It strikes a good balance between being concise and being explicit. It's not overly clever (like the split approach) nor overly complex (like the mathematical approach).

6. **Performance**: While not the absolute fastest, the performance difference is negligible for this use case, and the readability gains outweigh any minor performance costs.

---

## Code Explanation

### Step-by-Step Breakdown

```javascript
function count_digit_three(n) {
    // Step 1: Convert number to string for easy character access
    const numStr = n.toString();
    
    // Step 2: Initialize counter
    let count = 0;
    
    // Step 3: Iterate through each character
    for (let i = 0; i < numStr.length; i++) {
        // Step 4: Check if current character is '3'
        if (numStr[i] === '3') {
            count++;
        }
    }
    
    // Step 5: Return final count
    return count;
}
```

### Key Design Decisions

1. **String Conversion**: Using `toString()` allows us to treat each digit as a character, making comparison straightforward.

2. **Character Comparison**: We compare with `'3'` (string) rather than `3` (number) because we're working with string characters.

3. **Immutable Input**: The function doesn't modify the input parameter, following functional programming best practices.

4. **Zero-based Indexing**: Standard JavaScript loop pattern for array/string iteration.

---

## Test Cases

The script includes four test cases covering different scenarios:

| Input   | Expected Output | Scenario                    |
|---------|----------------|-----------------------------|
| `39532` | `2`            | Multiple 3's in the middle  |
| `12345` | `1`            | Single 3 in the middle      |
| `67551` | `0`            | No 3's present              |
| `34533` | `3`            | Multiple 3's at different positions |

---

## Time and Space Complexity

- **Time Complexity**: O(d) where d is the number of digits in the input number
- **Space Complexity**: O(d) for the string conversion

---

## Potential Enhancements

If this were to be extended, consider:
- Making the digit to count configurable (parameter)
- Supporting counting multiple digits
- Adding input validation (handling non-numeric inputs)
- Supporting negative numbers explicitly
- Adding unit tests with a testing framework (Jest, Mocha)

---

## Author Notes

This solution prioritizes **code clarity** and **maintainability** over cleverness. In a production environment, I would choose the approach that best serves the team's needs - which often means the most readable solution, not the most concise.
