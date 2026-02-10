//greater of two numbers

// This function returns the greater of two numbers without using if, ternary (?), or Math.max()
// Only arithmetic and comparison operators are used

function greaterOfTwo(x, y) {
    // x > y returns 1 if x is greater than y, and 0 otherwise
    const xIsGreater = (x > y);
    // y >= x returns 1 if y is greater than or equal to x, and 0 otherwise
    const yIsGreater = (y >= x);
    // if x is greater than y, xIsGreater will be 1 and yIsGreater will be 0, so (1 * x) + (0 * y) = x
    // if y is greater than or equal to x, xIsGreater will be 0 and yIsGreater will be 1, so (0 * x) + (1 * y) = y
    return (xIsGreater * x) + (yIsGreater * y);
}
// test cases
console.log(greaterOfTwo(10, 20));//Expected output: 20
console.log(greaterOfTwo(20, 10));//Expected output: 20
console.log(greaterOfTwo(10, 10));//Expected output: 10  