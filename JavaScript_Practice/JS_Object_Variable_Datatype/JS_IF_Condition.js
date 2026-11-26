/*
if (condition) {
    code block
} else {
    code block    
}
*/

var a = 40
var b = 40
if (a == b) {
    console.log("Both A and B have the same. ", a, b)
} else {
    console.log("A and B have different values. :", a, b)
}
// A and B have different values. : 40 50


console.log("-----------------------------")
// Write a program to check whether a given number is even or not. 
var p = 15
if(p%2 == 0) {
    console.log("Even number ", p)
} else {
    console.log("This is an odd number. ", p)
}


console.log("---------------------------------------")
//Write a program to check if a given number is divisible by 3 and 5. 
var q = 33
if (q%3 == 0 && q%5 == 0) {
    console.log("It's divisible by 3 and 5. ", q)
} else {
    console.log("This is not divisible by 3 and 5. :", q)
}


console.log("----------------------------------------")
//Write a program to check if a given number is divisible by 7 or 11. 
var r = 21
if (r%5==0) {
    console.log("Block 1 execute :", r)
} else 
    if (r%3 == 0 && r%5 == 0)
        {
            console.log("Block 2 execute :")
        }
        else
    console.log("Block 3 execute :", r)


// This is not divisible by 7 or 11. : 50

console.log("#############################################")
// In an `else if` condition, if any of the conditions is true, it won't check the remaining conditions. 
// It will just print the output and terminate the program. 
//if - else if - else condition program.
/*
if (condition1) {
    code block
} else if (condition2) {
    code block
} else if (condition3) {
    code block
} else {
    console.log("code block")
}
*/

// Write a program to get the greater value among three numbers.
var A = 90
var B = 90
var C = 60

if (A > B && A > C) {
    console.log("A has a greater value.", A)
} else if (B >A && B > C) {
    console.log("B has a greater value. :", B)
} else if (C > A && C > B) {
    console.log("C has great value. :", C)
} else (
    console.log("No one has greater value")
)

console.log("-------------------------------------------------")
// Nested if conditions, when one condition is dependent on another condition, are called nested if conditions. 

/*
if (condition1) {
    code block
    if(codition2) {
        code block
        if(condition3) {
            code block
        } else {
            else code block
            }
    
    } else {
        nested code block
    
    }
    
} else {
    else code block    
    
}

*/

//Write a program to simulate an interview process with the help of a nested if condition. 

var round1 = "pass"
var round2 = "pass"
var round3 = "pass"

if (round1 == "pass") {
    console.log("1st round is cleared")
    if(round2 == "pass") {
        console.log("2nd round is cleared")
        if (round3 == "pass") {
            console.log("Congratulation you are selected")
        } else {
            console.log("Failed in 3rd round.")
        }
    } else {
        console.log("Failed in 2nd round")
    }
} else{
    console.log("Failed in 1st round")
}

console.log("---------------------------")
// tarnary operator
//  result  = condition? true: false

var num = 14
var result = num%2 == 0? "This is Even number": "This is odd number"
console.log("result :", result)