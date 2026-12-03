/*
- Function: to create a block of code that we can reuse a number of times 
- A function can be defined in one particular file, and we can call it in another file. 
- Function accepts the parameters, and we can provide a different value for the same parameter. 
- Functions can return values, allowing us to use the results in other parts of our code. 
- Functions can be used to organize code into smaller, manageable pieces, 
  making it easier to read and maintain.

function function_name(param) {
    // code block
}

// call function
function_name(param value)

*/


function greeting(name) {
    console.log(`Hello ${name}, good morning`)
}

greeting("Rahul")
//name = Rahul

// There are two ways to provide a value to the parameter. 
//1. Pass by value : In this condition, we directly pass the value to the parameter. 
greeting("Mohit")

// 2. Pass by reference : In these conditions, we provide a reference to another variable, and then we'll pass a value. 
var x = "Raghav"
greeting(x)
//name = x

console.log("-------------------------------------")
// function With multiple params 
function addition(n1, n2, n3) {
    console.log("Addition :", n1+n2+n3)
}
// Iterator accepts the values in a sequence as per the parameters provided in the function name. 
addition(10, 20, 30)

console.log("-------------------------------------")
// Function with default parameter 
// In this condition, we will provide a default value to the parameters. 

function multiplication(x1, x2=6) {
    console.log("value of x1:", x1)
    console.log("value of x2:", x2)
    console.log("multipliction :", x1*x2)

}

// x1=20 and keep x2 as default value x=6
multiplication(20)
/*
value of x1: 20
value of x2: 6
multipliction : 120
*/

// Override the default parameter value. Next concept 
// x1= 10 and x2=30
// If we provide a new value to the default parameter, it will override the default value of that parameter. 
multiplication(10, 30)


console.log("--------- Function with return value -----------------")
// When a function returns any value, we can store that value and reuse it in another function. 
// To return a value from a function, we have to use the `return` keyword. 

function factorial(n) {
    var fact = 1
    for(var i=n; i>=1; i--) {
        fact = fact * i
    }
    return fact
}

var result = factorial(6)
console.log("result :", result)


// The `return` statement terminates the execution of functions once the condition is satisfied. 
function getSumofValues(n) {
    var sum = 0
    for (var i=1; i<=n; i++) {
        console.log(i)
        sum += i
        if (sum > 20) {
            console.log("return from if condition")
            return sum
        }
    }
    console.log("return from outside of loop")
    return sum
}

var result2 = getSumofValues(5)
console.log("result 2:", result2)

console.log("----------------------------")
var result3 = getSumofValues(10)
console.log("result 3:", result3)


console.log("------------ Arrow function ----------------")
// A function is nothing but a function without any name. Whenever we require a function concept, 
// we can directly define the function itself instead of creating it separately and calling it. 

var arrResult1 = (m) => {
    var multi = 1
    for(var i = 1; i<=m; i++) {
        multi *= i
    }
    return multi
}

var r1 = arrResult1(7)
console.log(r1)
console.log("output :", arrResult1(8))
console.log("output :", arrResult1())


console.log("Output:", (()=> {
    var n1 = 40
    var n2 = 50
    var n3 = 60
    var n4 = n1+n2+n3
    console.log(n4)
    return n4
})());

console.log("----------------------------")
// call back function : A function can be passed as a parameter to another function.
//  A 'callbackFun' parameter will accept only a function value as a parameter. 
function callBackFunction(n1, n2, callbackFun) {
    var result = n1+n2
    callbackFun(result)
    //showValue(result) // m = result
}

function showValue(m) {
    console.log("Result :", m)
}

//showValue(10)
var x = 100
showValue(x)
// m = x

callBackFunction(40, 50, showValue)
var p = 100
var q = 200

// callbackFun = showvalue
callBackFunction(p, q, showValue)

function square(q){
    console.log("square output :", q**2)
}

// callbackFun = square 
callBackFunction(3, 4, square)


// n1 = 7, n2 = 3, callbackFun = (e) => {
//     console.log("Cube output :", e**3)
// })
callBackFunction(7, 3, (e) => {
    console.log("Cube output :", e**3)
})


console.log("---------------------------")
function factorial(n) {
    var fact = 1
    for(var i=n; i>=1; i--) {
        fact = fact *i
    }
    return fact
}

for(var j=1; j<=10; j++) {
    var res = factorial(j)
    console.log(`factorial of ${j}:`, res)
}