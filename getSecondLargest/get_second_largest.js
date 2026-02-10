//get_second_largest.js

//function to get the second largest element in an array
function getSecondLargest(arr) {
    //check if the array has at least two elements
    if (arr.length < 2) {
        //return an error message if the array has less than two elements
        return "Array must have at least two elements";
    }

    //initialize largest and secondLargest to negative infinity
    let largest = -Infinity;
    let secondLargest = -Infinity;

    //loop through the array
    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];

        //if the current element is greater than the largest
        if (current > largest) {
            //update secondLargest to largest
            secondLargest = largest;
            //update largest to current element
            largest = current;

            // If current is larger than 'secondLargest' but not equal to 'largest'
            // This handles duplicates (Requirement 50)
        } else if (current > secondLargest && current < largest) {
            secondLargest = current;
        }
    }

    // Edge case: If secondLargest never changed, there were no unique values
    return (secondLargest === -Infinity) ? null : secondLargest;

}

//test cases
console.log(getSecondLargest([3, 1, 4, 1, 5, 9, 7])); //Expected output: 7
console.log(getSecondLargest([10, 10, 10]));        //Expected output: null
console.log(getSecondLargest([5]));                 //Expected output: null
console.log(getSecondLargest([2, 3]));              //Expected output: 2
console.log(getSecondLargest([-1, -5, -3]));         //Expected output: -3

