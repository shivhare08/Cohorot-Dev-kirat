function print(){
    console.log("heyy");
}

console.log("Start");

setTimeout(print , 1000) //here after 1 sec it will run but i didnt because thread wasn't free

let c = 0;
for(let i=0;i<=1000000000;i++){
    c += 1;
}

console.log("Task is ended");

// Start
// Task is ended
// heyy



//promise vs async await

function getData() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve("Data received!");
        }, 2000);

    });
}

getData()
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });

//--------------------------------------------------------------------

function getData() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve("Data received!");
        }, 2000);

    });
}

async function fetchData() {

    try {
        const result = await getData();
        console.log(result);

    } catch (error) {
        console.log(error);
    }

}

fetchData();

//promise vs async await


//error

//Because getData1() returns a normal number (20), not a Promise.
//.then() and .catch() are methods available on Promise objects, not on ordinary numbers.

// function getData1() {
//     return 20;
// }

// getData1()
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

//error

