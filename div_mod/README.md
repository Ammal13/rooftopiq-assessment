# Division and Modulo (div_mod)

## Problem Statement
Implement a function that computes both integer division (quotient) and remainder (modulo) without using the built-in division (`/`) or modulo (`%`) operators.

## How to Run

### Prerequisites
- Node.js installed on your system (for running JavaScript files)
- OR any modern web browser with a JavaScript console

### Running the Script

#### Option 1: Using Node.js (Command Line)
```bash
node div_mod.js
```

#### Option 2: Using a Web Browser
1. Open the browser's Developer Tools (F12)
2. Navigate to the Console tab
3. Copy and paste the code from `div_mod.js`
4. Press Enter to execute

### Expected Output
```
Quotient: 3
Remainder: 2
```

## Thought Process

### Understanding the Problem
The challenge is to implement division and modulo operations using only basic arithmetic operations (addition and subtraction). This requires understanding that:
- **Division (quotient)**: How many times does `y` fit completely into `x`?
- **Modulo (remainder)**: What's left over after dividing `x` by `y`?

For example, `17 ÷ 5 = 3 remainder 2` means:
- 5 fits into 17 exactly 3 times (5 + 5 + 5 = 15)
- There are 2 units left over (17 - 15 = 2)

### Approach Chosen: Repeated Subtraction

**Core Algorithm:**
```javascript
function div_mod(x, y) {
    if (y === 0) return "Cannot divide by zero";
    
    let quotient = 0;
    let remainder = x;
    
    while (remainder >= y) {
        remainder = remainder - y;
        quotient = quotient + 1;
    }
    
    return {
        quotient: quotient,
        remainder: remainder
    };
}
```

**How it works:**
1. Start with `remainder = x` and `quotient = 0`
2. While `remainder >= y`:
   - Subtract `y` from `remainder`
   - Increment `quotient` by 1
3. When the loop ends, `quotient` is the number of times we subtracted, and `remainder` is what's left

**Example walkthrough** (`div_mod(17, 5)`):
```
Initial: remainder = 17, quotient = 0

Iteration 1: 17 >= 5 → remainder = 12, quotient = 1
Iteration 2: 12 >= 5 → remainder = 7,  quotient = 2
Iteration 3: 7  >= 5 → remainder = 2,  quotient = 3
Iteration 4: 2  <  5 → STOP

Result: quotient = 3, remainder = 2
```

### Why This Approach?

**Advantages:**
- ✅ **Simple and intuitive**: Directly models the mathematical concept of division
- ✅ **No forbidden operators**: Uses only subtraction and comparison
- ✅ **Correct for all positive integers**: Works reliably for the problem domain
- ✅ **Easy to understand**: The logic is transparent and easy to verify

**Limitations:**
- ⚠️ **Performance**: O(x/y) time complexity - slow for large quotients
- ⚠️ **Negative numbers**: Current implementation doesn't handle negative inputs

## Alternative Approaches Considered

### 1. **Bit Manipulation (Binary Long Division)**
```javascript
function div_mod_binary(x, y) {
    let quotient = 0;
    let remainder = x;
    
    for (let i = 31; i >= 0; i--) {
        if ((remainder >> i) >= y) {
            quotient = quotient + (1 << i);
            remainder = remainder - (y << i);
        }
    }
    
    return { quotient, remainder };
}
```

**Why not chosen:**
- ❌ More complex and harder to understand
- ❌ Requires understanding of bitwise operations
- ❌ Overkill for this problem's requirements
- ✅ Would be O(log x) - much faster for large numbers

### 2. **Multiplication-Based Approach**
```javascript
function div_mod_multiply(x, y) {
    let quotient = 0;
    
    while (quotient * y <= x) {
        quotient++;
    }
    quotient--;
    
    let remainder = x - (quotient * y);
    return { quotient, remainder };
}
```

**Why not chosen:**
- ❌ Uses multiplication, which might be considered "cheating" if we're avoiding operators
- ❌ Still O(x/y) complexity
- ❌ Less direct than repeated subtraction

### 3. **Recursive Approach**
```javascript
function div_mod_recursive(x, y) {
    if (x < y) return { quotient: 0, remainder: x };
    
    const result = div_mod_recursive(x - y, y);
    return {
        quotient: result.quotient + 1,
        remainder: result.remainder
    };
}
```

**Why not chosen:**
- ❌ Risk of stack overflow for large quotients
- ❌ Less efficient due to function call overhead
- ❌ Harder to debug
- ✅ Elegant and functional programming style

## Key Design Decisions

### 1. **Error Handling**
```javascript
if (y === 0) return "Cannot divide by zero";
```
- Division by zero is mathematically undefined
- Returns a descriptive error message instead of throwing an exception
- Prevents infinite loops

### 2. **Return Type**
```javascript
return {
    quotient: quotient,
    remainder: remainder
};
```
- Returns an object with both values for convenience
- Allows accessing both results from a single function call
- Clear, self-documenting property names

### 3. **Variable Naming**
- `quotient`: The result of integer division
- `remainder`: What's left after division
- Clear, mathematical terminology that matches the problem domain

## Complexity Analysis

- **Time Complexity**: O(x/y) - proportional to the quotient
  - For `div_mod(100, 5)`: 20 iterations
  - For `div_mod(1000000, 1)`: 1,000,000 iterations (slow!)

- **Space Complexity**: O(1) - only uses a constant amount of memory

## Test Cases

```javascript
console.log(div_mod(17, 5));   // { quotient: 3, remainder: 2 }
console.log(div_mod(20, 4));   // { quotient: 5, remainder: 0 }
console.log(div_mod(7, 10));   // { quotient: 0, remainder: 7 }
console.log(div_mod(100, 7));  // { quotient: 14, remainder: 2 }
console.log(div_mod(15, 0));   // "Cannot divide by zero"
```

## Conclusion

The **repeated subtraction approach** was chosen for its simplicity, clarity, and direct mapping to the mathematical concept of division. While not the most efficient solution for large numbers, it perfectly demonstrates the fundamental principle of division and meets all the problem requirements without using forbidden operators.
