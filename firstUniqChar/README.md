# First Unique Character

## Problem Statement
Write a function that takes a string and returns the first unique character in the string. If no unique character is found, return `null`.

## How to Run

### Prerequisites
- Node.js installed on your system

### Running the Script
1. Navigate to the project directory:
   ```bash
   cd c:\rooftopiq-assessment\firstUniqChar
   ```

2. Run the script using Node.js:
   ```bash
   node first_uniq_char.js
   ```

### Expected Output
```
p
null
a
m
null
```

## Thought Process

### Understanding the Problem
The challenge is to find the **first** character in a string that appears exactly once. This requires:
1. Tracking the frequency of each character
2. Maintaining the original order of characters
3. Returning the first character with a frequency of 1

### Approach Chosen: Two-Pass Hash Map Solution

#### Implementation Strategy
1. **First Pass**: Count the frequency of each character using a hash map (object)
2. **Second Pass**: Iterate through the string again to find the first character with a count of 1

#### Code Breakdown
```javascript
function firstUniqChar(str) {
    // Step 1: Build frequency map
    const charCount = {};
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        charCount[char] = (charCount[char] || 0) + 1;
    }
    
    // Step 2: Find first unique character
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (charCount[char] === 1) {
            return char;
        }
    }
    
    return null;
}
```

#### Why This Approach?
- **Maintains Order**: The second loop preserves the original string order
- **Efficient Lookup**: Hash map provides O(1) character frequency lookup
- **Clear Logic**: Separates counting from searching, making the code easy to understand
- **Time Complexity**: O(n) - we traverse the string twice, but this is still linear
- **Space Complexity**: O(k) where k is the number of unique characters

### Alternative Methods Considered

#### 1. **Single Pass with Ordered Map**
```javascript
function firstUniqCharMap(str) {
    const charMap = new Map();
    
    for (let char of str) {
        charMap.set(char, (charMap.get(char) || 0) + 1);
    }
    
    for (let [char, count] of charMap) {
        if (count === 1) {
            return char;
        }
    }
    
    return null;
}
```

**Pros**:
- Uses ES6 Map which maintains insertion order
- Slightly more modern JavaScript syntax

**Cons**:
- Still requires two passes (one to build map, one to find unique)
- Map iteration might be slightly slower than string iteration
- Less intuitive for developers unfamiliar with Map

**Why Not Chosen**: The plain object approach is more universally understood and performs similarly.

#### 2. **indexOf/lastIndexOf Approach**
```javascript
function firstUniqCharIndexOf(str) {
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (str.indexOf(char) === str.lastIndexOf(char)) {
            return char;
        }
    }
    return null;
}
```

**Pros**:
- Concise and easy to understand
- No additional data structure needed

**Cons**:
- **Time Complexity**: O(n²) - for each character, we search the entire string twice
- Very inefficient for long strings
- `indexOf` and `lastIndexOf` each traverse the string

**Why Not Chosen**: Poor performance on large inputs. The hash map approach is significantly more efficient.

#### 3. **Array Filter Approach**
```javascript
function firstUniqCharFilter(str) {
    const chars = str.split('');
    const unique = chars.find(char => 
        chars.filter(c => c === char).length === 1
    );
    return unique || null;
}
```

**Pros**:
- Functional programming style
- Very concise

**Cons**:
- **Time Complexity**: O(n²) - for each character, we filter the entire array
- Creates unnecessary intermediate arrays
- Less readable for developers unfamiliar with functional methods

**Why Not Chosen**: Sacrifices performance for brevity. Not suitable for production code with large inputs.

#### 4. **Set-Based Approach with Tracking**
```javascript
function firstUniqCharSet(str) {
    const seen = new Set();
    const duplicates = new Set();
    
    for (let char of str) {
        if (seen.has(char)) {
            duplicates.add(char);
        } else {
            seen.add(char);
        }
    }
    
    for (let char of str) {
        if (!duplicates.has(char)) {
            return char;
        }
    }
    
    return null;
}
```

**Pros**:
- O(n) time complexity
- Uses Sets for efficient lookups

**Cons**:
- Requires two Sets instead of one object
- More complex logic
- Slightly more memory usage

**Why Not Chosen**: More complex than the hash map approach without significant performance benefits.

## Test Cases Explained

| Input | Output | Explanation |
|-------|--------|-------------|
| `"parallel"` | `'p'` | 'p' appears once, all others appear multiple times |
| `"aabbcc"` | `null` | All characters appear exactly twice |
| `"barbie"` | `'a'` | 'a' is the first character that appears only once |
| `"mississippi"` | `'m'` | 'm' appears once at the beginning |
| `"aabb"` | `null` | All characters appear exactly twice |

## Conclusion

The **two-pass hash map solution** was chosen because it offers:
- ✅ Optimal O(n) time complexity
- ✅ Clear, maintainable code structure
- ✅ Efficient character frequency tracking
- ✅ Preservation of original string order
- ✅ Good balance between performance and readability

This approach is well-suited for real-world applications where string length can vary significantly and performance matters.
