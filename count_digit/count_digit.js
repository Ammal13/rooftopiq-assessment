//count_digit.js

//write a function that counts the number of 3's in a given number
function count_digit_three(n) {
    //convert the number to a string
    const numStr = n.toString();
    //initialize a counter
    let count = 0;
    //loop through the string
    for (let i = 0; i < numStr.length; i++) {
        //if the character is a 3, increment the counter
        if (numStr[i] === '3') {
            count++;
        }
    }
    //return the count
    return count;
}

//test cases
console.log(count_digit_three(39532));//Expected output: 2
console.log(count_digit_three(12345));//Expected output: 1
console.log(count_digit_three(67551));//Expected output: 0
console.log(count_digit_three(34533));//Expected output: 3