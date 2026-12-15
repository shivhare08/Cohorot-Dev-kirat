// 1. What is a callback function?
// A callback is a function that is passed as an argument to another function so that it can be executed later or at a specific point.


// function login() {
//     console.log("User logged in!");
// }

// document.querySelector("button").addEventListener("click", login); //addEventListener ne login ko as a argument lelia jb click hoga tb login function apna kaam krega

// In simple words:
// You give one function to another function, and the second function decides when to call it.

function greet(){   //this is the simple function //soo this is the callback function
    console.log("Hello");
}

function processUser(callback){     //here this function accept the function and then the function taking an argument
    callback()           //ye function function lene ke liye hi bana h
}

processUser(greet)      //i have passed the greet function 


//another eample
function calculate(a, b, callback) {
    let result = a + b;
    callback(result);
}

function displayResult(value) {
    console.log("Result:", value);
}

calculate(10, 20, displayResult);



//asynchronous behaviour
console.log("Start");

setTimeout(function() {
    console.log("Inside callback");
}, 2000);

console.log("End");         
//asynchronous behaviour


//synchronous behaviour
function delay() {
    return new Promise((resolve) => {   //that here it is promising that it will return something and dont worry it will not say a lie that can stuck something
        setTimeout(resolve, 2000);
    });
}

//A Promise is a JavaScript object that represents the eventual success or failure of an asynchronous operation.
//await: Pauses execution of the surrounding async function until the Promise settles. It does not block the entire JavaScript thread.

//The golden rule: await means "Wait for this Promise before continuing this function, but let the rest of JavaScript keep working."

async function execute() {
    console.log("Start");

    await delay(); //jab tak delay() fun pura complete ni hota tbtak rukenge yhi

    console.log("End");
}

execute();
//synchronous behaviour



//another
const myPromise = new Promise((resolve, reject) => {

    let pizzaDelivered = true;

    if (pizzaDelivered) {
        resolve("Pizza delivered successfully!");
    } else {
        reject("Pizza delivery failed!");
    }

});

myPromise.then((result)=>{
    console.log(result);
}).catch((error)=>{
    console.log(error);
})
//another