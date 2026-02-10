//string reverse

//reversing a string using for loop
function reverseString(str) {
    //initialize an empty string
    let reversedStr = "";
    //loop through the string from the end to the beginning
    for (let i = str.length - 1; i >= 0; i--) {
        //append the character to the reversed string
        reversedStr += str[i];
    }
    //return the reversed string
    return reversedStr;
}

//testing the function
console.log(reverseString("hello"));// Expected output: olleh
console.log(reverseString("rooftop"));// Expected output: potfoor
console.log(reverseString("javascript"));// Expected output: tpircsavaj
console.log(reverseString("assessment"));// Expected output: tnemssessa
