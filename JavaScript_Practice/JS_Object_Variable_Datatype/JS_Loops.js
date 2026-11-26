// A loop is a concept where you want to execute any particular piece of code n times, 
// repeat n times, or iterate n times. Then we use a loop. 

// For loop for loop : required three parameters:
// 1. Start value
// 2. Condition
// 3. Increment or decrement
/*

for(start value;  condition; increment or decrement) {
    code block

}
*/

for(var i=1; i<=10; i++) {
    console.log(i)
}

console.log("-------------------")
// print reverse numbers
for(var i=10; i>0; i--) {
    console.log(i)
}


console.log("---------------------------")
// write a program to get sum of all values from 1 to 10
var sum = 0
for(let j=1; j<=10; j++) {
    sum += j // sum = sum + j
    console.log(j, sum)
}
console.log("Total output :", sum)
console.log("value of j:", j)


console.log("---------------------------")
// write a program to get factorial of given number
// factorial 5 = 5*4*3*2*1 : 120
var fact =1
for(var j=5; j>0; j--) {
    fact = fact * j
}

console.log("output :", fact)

console.log("-------------------------------")
// Write a program to get all the values which are divisible by 3 and 5 from 1 to 100. 
for(var k = 1; k<=100; k++) {
    if (k%3 == 0 && k%5 == 0) {
        console.log(k)
    }
}


console.log("#######################################")
// Nested for loop condition :
/*
/outer loop
for(condition) {
    code block
    // inner loop
    for (condition2) {
        code block
    }
}
*/
// For one single value of the outer loop, the entire inner loop will execute. 
for(var i=1; i<=5; i++) { // i = 1
    console.log("address i:", i)
    for(var j=1; j<=3; j++) {
        console.log("package j :", j)
    }
    console.log("-----------")

}


console.log("######################################")
// Write a program to get the factorial of all numbers from 1 to 10. 

for(var i=1; i<=10; i++) {
    var fact = 1
    for(var j=i; j>=1; j--) {
        fact *=j 
    }
    console.log(`Factorial of ${i}: ${fact}`)
}

console.log("################### While Loop #################")
// while loop : A while loop executes till a certain condition is true. 
var n1 = 1
while(n1 <=10) {
    console.log(n1)
    n1 += 1
}

console.log("-------------------------------")
// continue : The `continue` keyword helps to move to the next iteration without executing the remaining piece of code. 
// break : The `break` statement terminates your loop execution Immediately. 

var n2 = 1
while(n2 <=10) {
    if (n2 == 5 || n2 == 7 || n2 == 8) {
        n2 += 1
        continue // The `continue` statement helps us to move to the next value in the loop. 
    }
    console.log(n2)
    n2 += 1
}


console.log("-------------------------------")
var n3 = 0
while(true) {
    n3 += 1
    console.log(n3)
    if (n3 == 1000) {
        break // The keyword helps us to terminate the program immediately. 
    }
}


console.log("##################### DO while loop #########")
// A while loop executes the program at least once, even if the condition is false. 
var t=-1
var arr1 = [11, 20, 13, 50, 40, 18]
do{ 
    t += 1
    console.log(arr1[t])
    
} while(arr1[t]%2 == 0)




//############################ Loops Programs ########################################
/*

*
* * 
* * * 
* * * *
* * * * *
* * * * * *

*/

var pattern = "*"
for (var i=1; i<=6; i++) {// i=1, 2, 3
    var temp = ""
    for(var j=1; j<=i; j++) { // (1, 1) (1, 2) (1, 3)
        temp = temp + " "+pattern // 1
    }
    console.log(temp)
}

console.log("################ Pattern2 ###############")
/*

* * * * * *
* * * * * 
* * * *
* * *
* *
* 

*/

for(var i=6; i>=1; i--) {
    var temp = ""
    for(var j=1; j<=i; j++) {
        temp = temp + " " + j
    }
    console.log(temp)
}


/*
* * * * * * i=1
*         * i=2
*         * i=3
*         * i=4
*         * i=5
* * * * * * i=6
*/
console.log("----------------------------------")
var pattern = "*"
for(var i=1; i<=6; i++) {
    var temp = ""
    for(var j=1; j<=6; j++) {
        if(i>1 && i<6) {
            if(j == 1 || j == 6) {
                temp = temp + " "+pattern
            } else {
                 temp = temp + " "+ " "
            }

        } else {
            temp = temp + " "+pattern
        }
    }
    console.log(temp)
}

console.log("--------------------------------")
/*

* * * * * * * i=1
      *       i=2
      *       i=3
      *       i=4
      *       i=5
      *       i=6
*/

var ptrn = "*"
for(var i=1; i<=6; i++) {
    var temp = ""
    for(var j=1; j<=7; j++) {
        if (i>1) {
            if(j==4) {
                temp = temp + " " + ptrn
            } else {
                temp = temp + " " + " "
            }
        } else {
            temp = temp + " " + ptrn
        }
    }
    console.log(temp)
}
