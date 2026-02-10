//div_mod.js

// Computes integer division (x // y) and remainder (x % y)
function div_mod(x, y) {
    // Handle division by zero
    if (y === 0) return "Cannot divide by zero";

    // Initialize quotient and remainder
    let quotient = 0;
    let remainder = x;

    // Repeatedly subtract y from x until remainder is less than y
    while (remainder >= y) {
        remainder = remainder - y;
        quotient = quotient + 1;
    }
    // Return object containing quotient and remainder  
    return {
        quotient: quotient,
        remainder: remainder
    };
}

// Verification
const result = div_mod(17, 5);
console.log("Quotient:", result.quotient);  // Expected: 3
console.log("Remainder:", result.remainder); // Expected: 2