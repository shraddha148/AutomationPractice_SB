// https://sqatools.in/javascript-exception-handling/

function try_catch_block(){
    try{
        var a = 10/b
        console.log("value of a :", a)

    } catch(error) {
        console.log("Error Message :", error.message)
        console.log("Error name :", error.name)
        console.log("Error stack :", error.stack)
    }

    console.log("Execution continue .....")
}

//try_catch_block()

function try_catch_finally_block(val) {
    try {
        var num = val
        console.log(num.toLowerCase()) 

    } catch(error){
        console.log("Exception name:", error.name)
        console.log("Exception error message:", error.message)
    } finally {
        console.log("Finally block execution success")
        console.log("Cleaned up all entries from database")
    }
}

//try_catch_finally_block(80)
/*Exception name: TypeError
Exception error message: num.toLowerCase is not a function
Finally block execution success
Cleaned up all entries from database
*/

//try_catch_finally_block('HELLO')
/*
hello
Finally block execution success
Cleaned up all entries from database
*/

console.log("-----------------custom throw error -----------------------")
function try_throw_custom_error(amount, balance) {
    try {
        if(typeof amount !== 'number') {
            throw new TypeError("Amount should be in number")
        } else if (amount > balance) {
            throw new Error("Insufficient Balance")
        }
        return balance - amount
        
    } catch(error) {
        console.log("Error message :", error.message)
        console.log("Error name :", error.name)
        console.log("Error data:", error.stack)
    }
}

// const remaining = try_throw_custom_error(20000, 30000)
// console.log("Remaining Balance :", remaining)
// // Remaining Balance : 10000

// const remaining2 = try_throw_custom_error('JavaScript', 30000)
// console.log("Remaining Balance 2:", remaining2)



function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("API server offline")), 5000);
  });
}

// fetchData()
//   .then(data => console.log(data))
//   .catch(err => console.log("Promise Error:", err.message));



async function loadUserData() {
  try {
    let response = await fetchData(); // Waits for promise resolution/rejection
    console.log(response);
  } catch (err) {
    console.log("Async/Await Error:", err.message);
  }
}

await loadUserData();
console.log("Execution continues after async function call...");


console.log("-----------------Nested try catch block -----------------------")

function nested_try_catch_block() {
    try {
        var b = 10
        var a = b/20
        console.log("value of a :", a)
        try{

            var c = 100
            console.log(c.toUpperCase())

        } catch(error2) {
            console.log("Inner catch")
            console.log("Inner error name :", error2.name)
            console.log("Inner error message :", error2.message)
        }

    } catch(error) {
        console.log("outer catch")
        console.log("outer error name :", error.name)
        console.log("outer error msg :", error.message)
    }

}

nested_try_catch_block()


console.log("----------------Handle JSON Errors ------------------------")

let jsonData = '{"name":"Deepesh"}';

try {
    let user = JSON.parse(jsonData);
    console.log(user.name);

} catch(error) {
    console.log("Invalid JSON");
}