# Simple Stack Implementation

A lightweight JavaScript implementation of a stack data structure without using built-in array methods like `push()` and `pop()`.

## Table of Contents
- [Overview](#overview)
- [How to Run](#how-to-run)
- [Implementation Details](#implementation-details)
- [Thought Process](#thought-process)
- [Alternative Approaches](#alternative-approaches)
- [API Reference](#api-reference)

## Overview

This project implements a basic stack data structure in JavaScript with the following operations:
- **push**: Add an item to the top of the stack
- **pop**: Remove and return the top item
- **peek**: View the top item without removing it
- **isEmpty**: Check if the stack is empty

## How to Run

### Prerequisites
- Node.js installed on your system (version 12 or higher recommended)
- Alternatively, any modern web browser with a JavaScript console

### Option 1: Using Node.js (Recommended)

1. **Navigate to the project directory:**
   ```bash
   cd c:\rooftopiq-assessment\simple_stack
   ```

2. **Run the script:**
   ```bash
   node simple_stack.js
   ```

3. **Expected Output:**
   ```
   30
   30
   20
   10
   10
   true
   ```

### Option 2: Using a Web Browser

1. **Create an HTML file** (optional, for browser testing):
   ```html
   <!DOCTYPE html>
   <html>
   <head>
       <title>Simple Stack Test</title>
   </head>
   <body>
       <h1>Check the Console (F12)</h1>
       <script src="simple_stack.js"></script>
   </body>
   </html>
   ```

2. **Open the HTML file** in your browser and check the console (F12) for output.

### Option 3: Using Browser Console Directly

1. Copy the entire contents of `simple_stack.js`
2. Open your browser's developer console (F12)
3. Paste the code and press Enter
4. Observe the output in the console

## Implementation Details

### Core Design Decisions

The implementation uses a JavaScript class with an internal array (`this.stack`) to store elements. The key constraint was to avoid using built-in array methods like `push()` and `pop()`.

### Method Implementations

#### 1. **push(item)**
```javascript
push(item) {
    this.stack[this.stack.length] = item;
}
```
- Uses direct array indexing with `this.stack.length` to add items
- Automatically expands the array by assigning to the next available index
- Time Complexity: O(1)

#### 2. **pop()**
```javascript
pop() {
    if (this.isEmpty()) {
        return null;
    }
    const top = this.stack[this.stack.length - 1];
    this.stack.length = this.stack.length - 1;
    return top;
}
```
- Retrieves the last element using `this.stack.length - 1`
- Manually reduces array length to remove the element
- Returns `null` for empty stacks (defensive programming)
- Time Complexity: O(1)

#### 3. **peek()**
```javascript
peek() {
    if (this.isEmpty()) {
        return null;
    }
    return this.stack[this.stack.length - 1];
}
```
- Similar to `pop()` but doesn't modify the stack
- Returns `null` for empty stacks
- Time Complexity: O(1)

#### 4. **isEmpty()**
```javascript
isEmpty() {
    return this.stack.length === 0;
}
```
- Simple length check
- Time Complexity: O(1)

## Thought Process

### Problem Analysis

The challenge was to implement a stack data structure while adhering to the constraint of not using built-in `push()` and `pop()` methods. This required understanding how arrays work at a lower level in JavaScript.

### Key Insights

1. **Array Length Property**: JavaScript's `array.length` property is both readable and writable. By setting `this.stack.length = this.stack.length - 1`, we can effectively remove the last element without using `pop()`.

2. **Direct Indexing**: Arrays in JavaScript can be accessed and modified using bracket notation. Setting `this.stack[this.stack.length] = item` automatically expands the array and adds the new element.

3. **Null Returns**: Returning `null` for operations on empty stacks provides a clear signal to the caller that the operation couldn't be completed, following defensive programming principles.

### Design Philosophy

- **Simplicity**: Keep the implementation straightforward and easy to understand
- **Efficiency**: All operations run in O(1) constant time
- **Safety**: Include checks for edge cases (empty stack)
- **Clarity**: Use descriptive variable names and comments

## Alternative Approaches

### Alternative 1: Using a Linked List

**Approach:**
```javascript
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class SimpleStack {
    constructor() {
        this.top = null;
        this.size = 0;
    }
    
    push(item) {
        const newNode = new Node(item);
        newNode.next = this.top;
        this.top = newNode;
        this.size++;
    }
    
    pop() {
        if (this.isEmpty()) return null;
        const value = this.top.value;
        this.top = this.top.next;
        this.size--;
        return value;
    }
}
```

**Why Not Chosen:**
- More complex implementation with additional Node class
- Higher memory overhead (each node stores a reference to the next node)
- No significant performance advantage for this use case
- The array-based approach is more idiomatic in JavaScript

### Alternative 2: Using Object with Numeric Keys

**Approach:**
```javascript
class SimpleStack {
    constructor() {
        this.items = {};
        this.count = 0;
    }
    
    push(item) {
        this.items[this.count] = item;
        this.count++;
    }
    
    pop() {
        if (this.isEmpty()) return null;
        this.count--;
        const item = this.items[this.count];
        delete this.items[this.count];
        return item;
    }
}
```

**Why Not Chosen:**
- Requires manual tracking of count
- Need to explicitly delete properties to free memory
- Less intuitive than using arrays for sequential data
- Arrays are optimized for this type of access pattern in modern JavaScript engines

### Alternative 3: Using Array Splice

**Approach:**
```javascript
pop() {
    if (this.isEmpty()) return null;
    return this.stack.splice(this.stack.length - 1, 1)[0];
}
```

**Why Not Chosen:**
- `splice()` is a built-in array method, similar in spirit to `pop()`
- Violates the constraint of avoiding built-in convenience methods
- The goal was to understand low-level array manipulation

### Why the Current Approach Was Chosen

The **array-based implementation with direct indexing and length manipulation** was chosen because:

1. ✅ **Meets Requirements**: Doesn't use `push()` or `pop()` methods
2. ✅ **Simple and Readable**: Easy to understand and maintain
3. ✅ **Efficient**: O(1) time complexity for all operations
4. ✅ **Memory Efficient**: No additional data structures needed
5. ✅ **JavaScript Idiomatic**: Uses arrays in a way that's natural to JavaScript
6. ✅ **Educational**: Demonstrates understanding of how arrays work internally

## API Reference

### Constructor

```javascript
const stack = new SimpleStack();
```
Creates a new empty stack.

### Methods

#### `push(item)`
Adds an item to the top of the stack.

- **Parameters**: `item` - The element to add
- **Returns**: `undefined`
- **Time Complexity**: O(1)

**Example:**
```javascript
stack.push(10);
stack.push(20);
```

#### `pop()`
Removes and returns the top item from the stack.

- **Parameters**: None
- **Returns**: The top element, or `null` if the stack is empty
- **Time Complexity**: O(1)

**Example:**
```javascript
const top = stack.pop(); // Returns 20
```

#### `peek()`
Returns the top item without removing it.

- **Parameters**: None
- **Returns**: The top element, or `null` if the stack is empty
- **Time Complexity**: O(1)

**Example:**
```javascript
const top = stack.peek(); // Returns 10 (doesn't remove it)
```

#### `isEmpty()`
Checks if the stack is empty.

- **Parameters**: None
- **Returns**: `true` if empty, `false` otherwise
- **Time Complexity**: O(1)

**Example:**
```javascript
if (stack.isEmpty()) {
    console.log("Stack is empty!");
}
```

## Testing

The script includes a verification section that tests all operations:

```javascript
const myStack = new SimpleStack();
myStack.push(10);
myStack.push(20);
myStack.push(30);

console.log(myStack.peek());     // 30 (top element)
console.log(myStack.pop());      // 30 (removed)
console.log(myStack.pop());      // 20 (removed)
console.log(myStack.peek());     // 10 (top element)
console.log(myStack.pop());      // 10 (removed)
console.log(myStack.isEmpty());  // true (stack is now empty)
```

## License

This project is created for educational purposes as part of a technical assessment.

## Author

Created as part of the RooftopIQ assessment.
