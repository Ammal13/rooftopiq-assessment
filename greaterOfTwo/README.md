# Greater of Two Numbers

## Overview
This project contains a JavaScript function that returns the greater of two numbers **without using** conditional statements (`if`, `else`, ternary operator `?:`), or built-in methods like `Math.max()`.

## How to Run

### Prerequisites
- Node.js installed on your system (download from [nodejs.org](https://nodejs.org/))
- Alternatively, any JavaScript runtime environment or browser console

### Running the Script

#### Option 1: Using Node.js (Recommended)
```bash
node greater_of_two.js
```

#### Option 2: Using Browser Console
1. Open your browser's Developer Tools (F12)
2. Navigate to the Console tab
3. Copy and paste the contents of `greater_of_two.js`
4. Press Enter to execute

### Expected Output
```
20
20
10
```

## Problem Statement
Create a function that returns the greater of two numbers without using:
- `if` statements
- `else` statements
- Ternary operator (`? :`)
- `Math.max()` or similar built-in methods

## Thought Process & Solution Approach

### Chosen Approach: Boolean-to-Number Multiplication
The implemented solution leverages JavaScript's automatic type coercion of boolean values to numbers.

**Key Insight:**
- In JavaScript, `true` converts to `1` and `false` converts to `0` in arithmetic operations
- Comparison operators (`>`, `>=`) return boolean values
- We can use these booleans as multipliers to "select" the correct value

**Algorithm:**
```javascript
function greaterOfTwo(x, y) {
    const xIsGreater = (x > y);      // true (1) if x > y, false (0) otherwise
    const yIsGreater = (y >= x);     // true (1) if y >= x, false (0) otherwise
    return (xIsGreater * x) + (yIsGreater * y);
}
```

**How It Works:**

1. **When x > y:**
   - `xIsGreater = true` → converts to `1`
   - `yIsGreater = false` → converts to `0`
   - Result: `(1 * x) + (0 * y) = x` ✓

2. **When y > x:**
   - `xIsGreater = false` → converts to `0`
   - `yIsGreater = true` → converts to `1`
   - Result: `(0 * x) + (1 * y) = y` ✓

3. **When x == y:**
   - `xIsGreater = false` → converts to `0`
   - `yIsGreater = true` → converts to `1` (because `y >= x`)
   - Result: `(0 * x) + (1 * y) = y` (which equals x) ✓

### Alternative Methods Considered

#### Alternative 1: Bitwise Operations
```javascript
function greaterOfTwo(x, y) {
    const diff = x - y;
    const sign = (diff >> 31) & 1;  // Extract sign bit
    return x * (1 - sign) + y * sign;
}
```

**Why Not Chosen:**
- ❌ More complex and harder to understand
- ❌ Sign bit extraction using right shift (`>>`) is less intuitive
- ❌ May have issues with floating-point numbers
- ❌ Platform-dependent behavior (32-bit integer assumptions)

#### Alternative 2: Absolute Value Manipulation
```javascript
function greaterOfTwo(x, y) {
    return ((x + y) + Math.abs(x - y)) / 2;
}
```

**Why Not Chosen:**
- ❌ Uses `Math.abs()`, which might be considered a built-in helper (similar to `Math.max()`)
- ❌ Less clear what the formula is doing without mathematical knowledge
- ✓ Would work well for the problem if `Math.abs()` is allowed

#### Alternative 3: Array Sorting
```javascript
function greaterOfTwo(x, y) {
    return [x, y].sort((a, b) => b - a)[0];
}
```

**Why Not Chosen:**
- ❌ Uses array methods and callbacks, which is overkill
- ❌ Performance overhead of creating array and sorting
- ❌ Less efficient for just two numbers

#### Alternative 4: Recursive Approach
```javascript
function greaterOfTwo(x, y, count = 0) {
    return count === x && count === y ? x :
           count === x ? y :
           count === y ? x :
           greaterOfTwo(x, y, count + 1);
}
```

**Why Not Chosen:**
- ❌ Uses ternary operators (violates constraints)
- ❌ Extremely inefficient for large numbers
- ❌ Risk of stack overflow

### Why the Chosen Approach is Best

✅ **Clarity:** The boolean multiplication approach is straightforward and easy to understand

✅ **Efficiency:** O(1) time complexity with minimal operations

✅ **No Built-ins:** Uses only basic arithmetic and comparison operators

✅ **Type Safety:** Works correctly with both integers and floating-point numbers

✅ **Readability:** The code is self-documenting with clear variable names

✅ **Constraint Compliance:** Strictly adheres to all problem constraints

## Test Cases

The script includes three test cases that verify correctness:

| Test Case | Input | Expected Output | Actual Output |
|-----------|-------|-----------------|---------------|
| x < y     | (10, 20) | 20 | 20 |
| x > y     | (20, 10) | 20 | 20 |
| x == y    | (10, 10) | 10 | 10 |

## Code Structure

```
greaterOfTwo/
├── greater_of_two.js    # Main implementation file
└── README.md            # This documentation file
```

## Technical Details

- **Language:** JavaScript (ES6+)
- **Dependencies:** None
- **Runtime:** Node.js or any modern browser
- **Lines of Code:** 18

## Key Takeaways

This solution demonstrates:
- Creative use of JavaScript's type coercion
- Problem-solving without traditional control flow
- Writing clean, constraint-compliant code
- The power of boolean algebra in programming

## License

This project is part of a coding assessment.

## Author

Created as part of the RooftopIQ assessment.
