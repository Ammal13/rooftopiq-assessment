# Is Even - Number Parity Checker

A simple JavaScript function that determines whether a given number is even or odd.

## 📋 Table of Contents
- [Overview](#overview)
- [How to Run](#how-to-run)
- [Thought Process & Approach](#thought-process--approach)
- [Alternative Methods](#alternative-methods)
- [Test Cases](#test-cases)
- [Requirements](#requirements)

## 🎯 Overview

This project contains a JavaScript function `isEven()` that takes a number as input and returns:
- `true` if the number is even
- `false` if the number is odd

## 🚀 How to Run

### Prerequisites
- **Node.js** (version 12 or higher recommended)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

### Running the Script

1. **Navigate to the project directory:**
   ```bash
   cd c:\rooftopiq-assessment\is_even
   ```

2. **Run the script using Node.js:**
   ```bash
   node is_even.js
   ```

3. **Expected Output:**
   ```
   true
   false
   false
   true
   false
   ```

### Running in Browser Console

Alternatively, you can run this in any browser's developer console:

1. Open your browser's Developer Tools (F12 or right-click → Inspect)
2. Go to the **Console** tab
3. Copy and paste the entire contents of `is_even.js`
4. Press Enter to execute

## 💭 Thought Process & Approach

### Problem Analysis
The task is to determine if a number is even or odd. This is a fundamental programming problem that tests understanding of:
- Modulo operator (`%`)
- Conditional logic
- Boolean return values

### Chosen Approach: Modulo Operator

I chose to use the **modulo operator (`%`)** with the following logic:

```javascript
if (num % 2 === 0) {
    return true;  // Even number
} else {
    return false; // Odd number
}
```

**Why this approach?**

1. **Simplicity**: The modulo operator directly gives us the remainder of division, which is exactly what we need
2. **Efficiency**: O(1) time complexity - constant time operation
3. **Readability**: Clear and intuitive logic that's easy to understand
4. **Standard Practice**: This is the conventional method used across programming languages
5. **Works with all integers**: Handles positive, negative, and zero correctly

### Mathematical Foundation

When a number is divided by 2:
- **Even numbers** leave a remainder of `0` (e.g., 4 ÷ 2 = 2 remainder 0)
- **Odd numbers** leave a remainder of `1` (e.g., 5 ÷ 2 = 2 remainder 1)

The modulo operator (`%`) returns this remainder, making it perfect for this task.

## 🔄 Alternative Methods

While I chose the modulo approach, here are other valid methods I considered:

### 1. **Bitwise AND Operator**
```javascript
function isEven(num) {
    return (num & 1) === 0;
}
```

**Pros:**
- Slightly faster at the machine level
- More concise (one-liner)

**Cons:**
- Less readable for beginners
- Not as immediately intuitive
- Can be confusing for those unfamiliar with bitwise operations

**Why I didn't choose it:** While technically more efficient, the performance difference is negligible for most use cases, and code readability is more important for maintainability.

---

### 2. **String Manipulation (Last Digit Check)**
```javascript
function isEven(num) {
    const lastDigit = Math.abs(num).toString().slice(-1);
    return ['0', '2', '4', '6', '8'].includes(lastDigit);
}
```

**Pros:**
- Conceptually simple (check if last digit is even)

**Cons:**
- Inefficient (converts number to string)
- More code and complexity
- Slower performance
- Unnecessary type conversion

**Why I didn't choose it:** This approach is overcomplicated and introduces unnecessary overhead with string conversion.

---

### 3. **Recursive Division**
```javascript
function isEven(num) {
    num = Math.abs(num);
    if (num === 0) return true;
    if (num === 1) return false;
    return isEven(num - 2);
}
```

**Pros:**
- Demonstrates recursion concept

**Cons:**
- Extremely inefficient for large numbers
- Risk of stack overflow
- O(n) time complexity instead of O(1)
- Unnecessarily complex

**Why I didn't choose it:** This is a poor solution for production code due to performance issues and potential stack overflow errors.

---

### 4. **Mathematical Division and Floor Comparison**
```javascript
function isEven(num) {
    return Math.floor(num / 2) === num / 2;
}
```

**Pros:**
- Uses pure mathematical division

**Cons:**
- Less efficient than modulo
- Floating-point precision issues possible
- Less clear intent

**Why I didn't choose it:** The modulo operator is more semantically appropriate for checking divisibility.

---

### 5. **Ternary Operator (Concise Version)**
```javascript
function isEven(num) {
    return num % 2 === 0 ? true : false;
}

// Or even more concise:
function isEven(num) {
    return num % 2 === 0;
}
```

**Note:** This is actually a refinement of my chosen approach. The most concise version simply returns the boolean result directly without the if-else structure. Both are functionally identical.

---

## ✅ Final Decision

I chose the **modulo operator with if-else structure** because:

1. ✅ **Clarity**: Explicitly shows the true/false return paths
2. ✅ **Educational**: Better for learning and understanding control flow
3. ✅ **Standard**: Widely recognized pattern across programming languages
4. ✅ **Maintainable**: Easy for other developers to read and modify
5. ✅ **Efficient**: O(1) time complexity with minimal overhead

While the ultra-concise version (`return num % 2 === 0;`) is more elegant, the if-else structure is more explicit and better for educational purposes or code reviews.

## 🧪 Test Cases

The script includes the following test cases:

| Input | Expected Output | Reason |
|-------|----------------|--------|
| `4`   | `true`         | 4 is divisible by 2 |
| `5`   | `false`        | 5 is not divisible by 2 |
| `1`   | `false`        | 1 is not divisible by 2 |
| `2`   | `true`         | 2 is divisible by 2 |
| `3`   | `false`        | 3 is not divisible by 2 |

### Additional Test Cases to Consider

```javascript
console.log(isEven(0));    // true  - Zero is even
console.log(isEven(-2));   // true  - Negative even numbers
console.log(isEven(-3));   // false - Negative odd numbers
console.log(isEven(100));  // true  - Large even number
console.log(isEven(999));  // false - Large odd number
```

## 📦 Requirements

- **Node.js** (v12+) or any modern web browser
- No external dependencies required

## 📝 License

This is a simple educational project with no specific license.

---

**Author:** RooftopIQ Assessment  
**Date:** February 2026
