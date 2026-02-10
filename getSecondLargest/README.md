# Get Second Largest Element

## Problem Description
Find the second largest element in an array of numbers.

## How to Run

### Prerequisites
- Node.js installed on your system

### Running the Script
```bash
node get_second_largest.js
```

The script will execute the test cases and display the results in the console.

## Thought Process

### Understanding the Problem
The task is to find the second largest element in an array. Key considerations include:
- Handling arrays with duplicate values
- Handling arrays with insufficient elements
- Handling negative numbers
- Edge cases where all elements are the same

### Alternative Approaches Considered

#### 1. **Sorting Approach**
```javascript
function getSecondLargest(arr) {
    if (arr.length < 2) return null;
    const sorted = [...arr].sort((a, b) => b - a);
    for (let i = 1; i < sorted.length; i++) {
        if (sorted[i] < sorted[0]) {
            return sorted[i];
        }
    }
    return null;
}
```
**Pros:**
- Simple and easy to understand
- Handles duplicates naturally

**Cons:**
- Time complexity: O(n log n) due to sorting
- Space complexity: O(n) for creating a copy
- Inefficient for large arrays

#### 2. **Using Set to Remove Duplicates**
```javascript
function getSecondLargest(arr) {
    if (arr.length < 2) return null;
    const unique = [...new Set(arr)];
    if (unique.length < 2) return null;
    const sorted = unique.sort((a, b) => b - a);
    return sorted[1];
}
```
**Pros:**
- Automatically handles duplicates
- Relatively simple code

**Cons:**
- Time complexity: O(n log n) due to sorting
- Space complexity: O(n) for Set and sorted array
- Still inefficient for large datasets

#### 3. **Single Pass with Two Variables (Chosen Approach)**
```javascript
function getSecondLargest(arr) {
    if (arr.length < 2) {
        return "Array must have at least two elements";
    }
    
    let largest = -Infinity;
    let secondLargest = -Infinity;
    
    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        
        if (current > largest) {
            secondLargest = largest;
            largest = current;
        } else if (current > secondLargest && current < largest) {
            secondLargest = current;
        }
    }
    
    return (secondLargest === -Infinity) ? null : secondLargest;
}
```
**Pros:**
- Time complexity: O(n) - single pass through the array
- Space complexity: O(1) - only two variables needed
- Most efficient solution
- Handles all edge cases properly

**Cons:**
- Slightly more complex logic to understand initially

### Why I Chose the Single Pass Approach

I selected the **single pass with two variables** approach for the following reasons:

1. **Optimal Time Complexity**: O(n) is the best possible time complexity for this problem since we need to examine each element at least once.

2. **Minimal Space Usage**: Using only two variables (O(1) space) is far more efficient than creating copies or sorted arrays.

3. **Scalability**: This approach performs well even with very large arrays, making it production-ready.

4. **Handles All Edge Cases**:
   - Arrays with duplicates: `[10, 10, 10]` → `null`
   - Single element: `[5]` → `null`
   - Negative numbers: `[-1, -5, -3]` → `-3`
   - Normal cases: `[3, 1, 4, 1, 5, 9, 7]` → `7`

## Implementation Details

### Key Logic

1. **Initialization**: Both `largest` and `secondLargest` are initialized to `-Infinity` to handle negative numbers correctly.

2. **Main Loop**:
   - If current element is greater than `largest`: Update `secondLargest` to `largest`, then update `largest` to current
   - Else if current is greater than `secondLargest` but less than `largest`: Update `secondLargest` to current
   - This ensures we skip duplicates of the largest value

3. **Return Value**: If `secondLargest` is still `-Infinity`, it means no valid second largest exists (all elements are the same or array too small), so return `null`.

## Test Cases

The script includes comprehensive test cases:

```javascript
console.log(getSecondLargest([3, 1, 4, 1, 5, 9, 7])); // 7
console.log(getSecondLargest([10, 10, 10]));          // null
console.log(getSecondLargest([5]));                   // null
console.log(getSecondLargest([2, 3]));                // 2
console.log(getSecondLargest([-1, -5, -3]));          // -3
```

### Expected Output
```
7
null
null
2
-3
```

## Complexity Analysis

- **Time Complexity**: O(n) - Single pass through the array
- **Space Complexity**: O(1) - Only two variables used regardless of input size

## Edge Cases Handled

✅ Arrays with less than 2 elements  
✅ Arrays with all identical elements  
✅ Arrays with negative numbers  
✅ Arrays with duplicate values  
✅ Arrays with exactly 2 elements
