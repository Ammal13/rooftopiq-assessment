# String Reverse

A JavaScript implementation that reverses a given string using a for loop approach.

## 📋 Problem Statement

Create a function that takes a string as input and returns the reversed version of that string.

**Example:**
- Input: `"hello"`
- Output: `"olleh"`

## 🚀 How to Run

### Prerequisites
- Node.js installed on your system (Download from [nodejs.org](https://nodejs.org/))

### Running the Script

1. **Navigate to the project directory:**
   ```bash
   cd c:\rooftopiq-assessment\string_rev
   ```

2. **Run the script using Node.js:**
   ```bash
   node string_rev.js
   ```

3. **Expected Output:**
   ```
   olleh
   potfoor
   tpircsavaj
   tnemssessa
   ```

### Running in Browser Console

Alternatively, you can copy the code and run it directly in your browser's developer console:
1. Open your browser (Chrome, Firefox, Edge, etc.)
2. Press `F12` or right-click and select "Inspect"
3. Go to the "Console" tab
4. Copy and paste the code from `string_rev.js`
5. Press Enter to execute

## 💡 Thought Process

### Problem Analysis

The task requires reversing a string, which means:
- The last character should become the first
- The second-to-last should become the second
- And so on...

### Alternative Approaches Considered

I evaluated several methods to reverse a string in JavaScript:

#### 1. **Built-in Array Methods (split-reverse-join)**
```javascript
function reverseString(str) {
    return str.split('').reverse().join('');
}
```
**Pros:**
- Very concise (one-liner)
- Leverages built-in JavaScript methods
- Easy to read and understand

**Cons:**
- Less educational for understanding the reversal logic
- Creates intermediate arrays (memory overhead)
- Relies on multiple method calls

#### 2. **For Loop (Chosen Approach)**
```javascript
function reverseString(str) {
    let reversedStr = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversedStr += str[i];
    }
    return reversedStr;
}
```
**Pros:**
- Demonstrates fundamental programming concepts
- Clear logic flow that's easy to debug
- No dependency on advanced JavaScript methods
- Shows explicit iteration and string building

**Cons:**
- More verbose than built-in methods
- Slightly more code to maintain

#### 3. **Recursion**
```javascript
function reverseString(str) {
    if (str === "") return "";
    return reverseString(str.substr(1)) + str.charAt(0);
}
```
**Pros:**
- Elegant and functional programming style
- Demonstrates recursion concept

**Cons:**
- Can cause stack overflow for very long strings
- Less intuitive for beginners
- Performance overhead from multiple function calls

#### 4. **Array.from() with reverse()**
```javascript
function reverseString(str) {
    return Array.from(str).reverse().join('');
}
```
**Pros:**
- Modern ES6 approach
- Clean and readable

**Cons:**
- Similar to split-reverse-join approach
- Creates intermediate array

#### 5. **Spread Operator with reverse()**
```javascript
function reverseString(str) {
    return [...str].reverse().join('');
}
```
**Pros:**
- Very modern and concise
- Uses ES6 spread syntax

**Cons:**
- May not be familiar to all developers
- Creates intermediate array

### Why I Chose the For Loop Approach

I selected the **for loop approach** for the following reasons:

1. **Educational Value**: The for loop clearly demonstrates the algorithm's logic, making it easier to understand how string reversal works at a fundamental level.

2. **Transparency**: Every step is explicit:
   - Initialize an empty string
   - Iterate from the last character to the first
   - Build the reversed string character by character
   - Return the result

3. **Performance Clarity**: While not necessarily faster in practice, the approach shows direct string manipulation without creating intermediate data structures.

4. **Debugging Friendly**: If there's an issue, it's easy to add console.log statements inside the loop to see what's happening at each iteration.

5. **Interview Readiness**: This approach demonstrates understanding of:
   - Loop control structures
   - String indexing
   - Variable initialization and manipulation
   - Algorithm design

6. **No External Dependencies**: Doesn't rely on knowing specific JavaScript array methods, making it more portable conceptually to other programming languages.

## 🧪 Test Cases

The script includes four test cases:

| Input | Expected Output | Description |
|-------|----------------|-------------|
| `"hello"` | `"olleh"` | Basic word reversal |
| `"rooftop"` | `"potfoor"` | Company name reference |
| `"javascript"` | `"tpircsavaj"` | Longer word |
| `"assessment"` | `"tnemssessa"` | Word with repeated letters |

## 📝 Code Explanation

```javascript
function reverseString(str) {
    // Step 1: Create an empty string to store the result
    let reversedStr = "";
    
    // Step 2: Loop backwards through the input string
    // Start at the last index (str.length - 1)
    // Continue while i is greater than or equal to 0
    // Decrement i by 1 each iteration
    for (let i = str.length - 1; i >= 0; i--) {
        // Step 3: Append each character to the reversed string
        reversedStr += str[i];
    }
    
    // Step 4: Return the fully reversed string
    return reversedStr;
}
```

### Time and Space Complexity

- **Time Complexity**: O(n) - where n is the length of the string. We iterate through each character exactly once.
- **Space Complexity**: O(n) - we create a new string of the same length as the input.

## 🔍 Additional Notes

- The function handles empty strings correctly (returns an empty string)
- Works with strings containing spaces, numbers, and special characters
- Case-sensitive (uppercase letters remain uppercase in their new positions)

## 📚 Learning Outcomes

This implementation demonstrates:
- String manipulation in JavaScript
- For loop iteration
- Working with string indices
- Variable declaration and assignment
- Function creation and invocation
- Console output for testing

## 🛠️ Potential Enhancements

Future improvements could include:
- Input validation (checking if the input is actually a string)
- Handling Unicode characters properly
- Adding user input functionality
- Creating a web interface for interactive testing
- Performance benchmarking against other methods
