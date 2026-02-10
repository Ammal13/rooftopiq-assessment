//first_uniq_char.js

//Write a function that takes a string and returns the first unique character in the string.
//If no unique character is found, return null.
function firstUniqChar(str) {
    //create an object to store the count of each character
    const charCount = {};

    //iterate through the string and store the count of each character
    for (let i = 0; i < str.length; i++) {
        //get the character at the current index
        const char = str[i];
        //increment the count of the character
        charCount[char] = (charCount[char] || 0) + 1;
    }

    //iterate through the string and return the first character with a count of 1
    for (let i = 0; i < str.length; i++) {
        //get the character at the current index
        const char = str[i];
        //if the count of the character is 1, return the character
        if (charCount[char] === 1) {
            return char;
        }
    }

    //if no unique character is found, return null
    return null;
}

// Test cases
console.log(firstUniqChar("parallel")); // Expected: 'p'
console.log(firstUniqChar("aabbcc")); // Expected: null
console.log(firstUniqChar("barbie")); // Expected: 'a'
console.log(firstUniqChar("mississippi")); // Expected: 'm'
console.log(firstUniqChar("aabb")); // Expected: null
