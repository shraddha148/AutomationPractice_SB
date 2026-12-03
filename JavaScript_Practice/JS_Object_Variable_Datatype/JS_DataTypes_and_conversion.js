/*
Two types of data types:
1. Primitive: Primitive data types are those types of data types
           which are immutable in nature and only hold one value at a time. 
           We have a few primitive data types:
    1. number
    2. string
    3. boolean
    4. null
    5. undefined
    6. bigint
    7. symbol

2. Non-primitive: Non-primitive data types are those data types that are mutable in nature 
                  and can hold multiple values at a time. 

    1. Array
    2. Object
    3. Function
*/


console.log("#################### Number #####################")
/*
- Number data types only hold the number value could Be positive, negative, or pointer values.
- Number data types are immutable in nature. 
- The maximum number of values that we can define as a number data type is from (2^53 - 1) to (2^-53 - 1). 
*/

var n1 = 5
var n2 = 564
var n3 = -67
var n4 = 78.9
var n5 = 7989879879898
console.log("value n1:", n1, ":", typeof n1)
console.log("value n2:", n2, ":", typeof n2)
console.log("value n3:", n3, ":", typeof n3)
console.log("value n4:", n4, ":", typeof n4)
console.log("value n5:", n5, ":", typeof n5)

console.log("#################### string #####################")
/*
- String data type is immutable in nature. 
- A string can contain one single character, a long string, and even an empty string as well. 
- String follows positive and negative indexing. If you want to get any character, 
  we can get it with the help of its index position. Index values start from 0. 
- A string can contain any type of value. It could be a number, a data type, an array, 
   an object, or special characters, but everything will be considered a string 
   if it is in double quotes or single quotes. 
*/

var s1 = ''
var s2 = "Hello"
var s3 = "We are 1234 learning &*(&(*)) JavaScript [5, 6, 7] fundamentals." 
let s5 ='onkar'
console.log("value of s1:", s1, typeof s1)
console.log("value of s2:", s2, typeof s2)
console.log("value of s3:", s3, typeof s3)
console.log("value of s5:", s5, typeof s5)


var s4 = "JavaScriptFundamentals"

// 0  1  2   3  4   5  6  7  8  9 10 11 12 13 14 15 16 17 18 +ve indexing
// J  a  v   a  S   c  r  i  p  t F   u  n  d  a  m  e n t a l s
//-19-18-17-16-15-14-13-12-11-10 -9 -8 -7 -6 -5 -4 -3 -2 -1 -ve indexing
console.log(s4[18]) // J
console.log(s4[3]) // S


var s11 = "Hello"
var s12 = "Good Morning"
//1 string concetenation with plus operator
var output = s11 + " " + s12
console.log("output :", output) // Hello Good Morning

//2. string cocatenation with backtick
var output2 = `${s11} Rahul, ${s12}`
console.log("output2 :", output2)
// Hello Rahul, Good Morning


console.log("#################### Boolean #########################")
// The boolean data type holds only two values: true and false. 
// Boolean Data type is generally the output of any specific condition. 
// Boolean data type is immutable in nature. 

var b = 10
var c = 20
var d = 10
console.log( b == c) // false
console.log( b == d) // true

console.log("#################### undefined #########################")
// When we declare the variable and don't assign a value, the default value is `undefined`. 
var A
console.log(A, typeof A) // undefined undefined

console.log("#################### null #########################")
// Declaring the variable, we want to intentionally keep some empty value, then we can assign `null`. 

var B = null
console.log(B, typeof B) //  null object

console.log("#################### bigint #########################")
// We assign the long number value to the variable, which is greater than 2^53 and is considered a big integer. 

var num = 7887987987987987987n
console.log(num, ":", typeof num)
// 7887987987987987987n : bigint


console.log("###########################################")
// Non-premitive datatype.

console.log("#################### Array data type ###################")
/*
- Array data type is mutable in nature. 
  It means we can modify or update the values at any point in time. 

- An array can hold different types of data. It could be a number, a string, or a set. etc.
  Means it can contain heterogeneous data 

- An array follows positive and negative indexing like a string, 
  so if you want to get any value with the help of indexing, we can get it. 

- Old data type for array is object data type, as it stores a different type of values.

*/
//          0     1       2    3    4          5
var arr1 = [34, 'Hello', 4.5, true, [5, 6, 7], {a: 123, b: 345}]
//          -6    -5      -4   -3    -2        -1

console.log(arr1, ":", typeof arr1)

console.log(arr1[4]) // [ 5, 6, 7 ]
console.log(arr1[4][1]) // 6
console.log(arr1[5]) // { a: 123, b: 345 }

arr1.push(100)
console.log(arr1)

var A1 = 200
var A1 = 100

const arr2 = [5, 6, 7, 8]
arr2.push(18)
console.log(arr2)
// re-assigment is not allowed
//arr2 = [7, 8, 9]


console.log("#################### Object data type ###################")
/*
- Object data type is mutable in nature. 
- Object data type stores values in key-value format. 
- Object data type does not allow duplicate keys.
   If we add duplicate keys, it will only consider the latest defined key data. 
- We can have the duplicate values. There is no restriction on value data. 
- Object data type does not follow indexing. 
*/

var obj1 = {a: 45, b: 67, c: 89}
console.log(obj1)

// Get a value with the help of a key. 
console.log(obj1['a']) // 45
console.log(obj1.b) // 67


// add value to object
obj1['d'] = 500
console.log(obj1) // { a: 45, b: 67, c: 89, d: 500 }


//12 Oct 2026

console.log("##################### Function datatype #############")
/*
- Then is a block of code that we can execute at any point in time. 
- When we define the function, the scope of the code inside the function is limited
 to that function itself. 
  We cannot access anything outside of the function. 
- Functions can be reused n number of times with different values. 

*/


function myFunction() {
    console.log("Hello, World!");
    console.log(myFunction, typeof myFunction)

}
myFunction()

//console.log(myFunction, typeof myFunction)

function addition(n1, n2) {
  console.log("addition of values :", n1+n2)
}

addition(40, 50)
addition(600, 700)

console.log("##################### Set datatype #############")
/*
- Set helps us to maintain the unique data. 
- It does not allow any duplicate value in the array. 
- It does not follow any indexing. 

*/

var arr1 = [3, 6, 3, 7, 9, 7, 8, 2]
var s1 = new Set(arr1)
console.log(s1) // Set(6) { 3, 6, 7, 9, 8, 2 }
s1.add(100)
console.log(s1)
s1.add(36) 
// try to add duplicate value
// it doesn't consider the duplicate value.
console.log(s1)
s1.add("Hello")
console.log(s1) // Set(8) { 3, 6, 7, 9, 8, 2, 100, 'Hello' }


//############################# Datatype Conversions ###########################################

//There are two types of data type conversion:
//1. Implicit conversion : Without providing any additional information,
//  it auto-converts one data type to another data type. 

// Example1 : When we try to add a string with a number, it auto-converts into a string. 
// When we add a number and the string contains only a number, then the entire output 
// will be converted to a string. It means it will concatenate the number and string. 

var result = 5 + '7'
console.log("result :", result,typeof result) // result : 57

var add = "100" + 10
console.log("result2 :", add, typeof add) //  10010, string

console.log("###############################")
// Example2 : When we perform subtraction of a string that contains a number and the actual number,
//  the data type converts into the number data type, and it performs the mathematical operation. 

var sub = 500 - "50"
console.log("result of sub is:", sub, typeof sub) // 450 number

var mul = "5" * 10
console.log("result of mul is:", mul, typeof mul) // 50 number

var div = 100 / "5"
console.log("result of div is:", div, typeof div) // 20 number

console.log("#############################")
// auto covert boolean into number.

var result3 = true + 5
console.log("result3 :", result3, typeof result3)
// 2 number

// Perform addition of an array in a number.  : When we perform addition of an array to a number,
// it auto-converts to a string and performs concatenation of an array with a number, 
// and the result is a string. 

var result4 = [6, 7, 8] + 10
console.log("result4 :", result4, typeof result4) 
// 6,7,810 string


console.log("#################################")
//2. Explicit conversion

// string into number
var s1 = "12"
var n1 = Number(s1)
console.log(n1, typeof n1,  n1*10)
// 6789 number 67890


console.log("-------------------------")
// parseFloat, parseInt
var v1 = "457.67909"
var f1 = parseInt(v1)
var f2 = parseFloat(v1)
console.log("integer value :", f1, typeof f1) // 45 number
console.log("parse float :", f2, typeof f2) // 45.67 number


console.log("--------------------------")
// Convert number into string.
var num = 405.22
var res = num.toString()
console.log("Result :", res, typeof res)
// Result : 405 string