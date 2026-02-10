//simple_stack.js

// SimpleStack class
class SimpleStack {
    // Constructor to initialize the stack
    constructor() {
        this.stack = [];
    }

    // Add an item to the top of the stack
    push(item) {
        this.stack[this.stack.length] = item;
    }

    // Remove and return the top item
    // Returns null if the stack is empty
    pop() {
        if (this.isEmpty()) {
            return null;
        }
        // Remove and return the top item
        const top = this.stack[this.stack.length - 1];
        this.stack.length = this.stack.length - 1;
        return top;
    }

    // View the top item without removing it
    // Returns null if the stack is empty
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        // View the top item without removing it
        return this.stack[this.stack.length - 1];
    }

    // Check if the stack is empty
    isEmpty() {
        return this.stack.length === 0;
    }
}

// Verification 
const myStack = new SimpleStack();
myStack.push(10);
myStack.push(20);
myStack.push(30);

console.log(myStack.peek()); // Expected: 30
console.log(myStack.pop());  // Expected: 30
console.log(myStack.pop());  // Expected: 20
console.log(myStack.peek()); // Expected: 10
console.log(myStack.pop());  // Expected: 10
console.log(myStack.isEmpty()); // Expected: true