


// let p = new Promise(resolve =>{
//     resolve("done")
// })

// p.then(res=>{
//     console.log(res);
// }).catch((e)=>{
//     console.log(e);
// })


// function resolve(res){
//     res("done") //here res is the same in .then and promise
// }

// let p = new Promise(resolve) //yha pr resolve bhi to ek function tha

// p.then(res=>{
//     console.log(res);
// }).catch((e)=>{
//     console.log(e);
// })

//callback hell
// setTimeout(() => {
//     console.log("Hey");
// }, 1000)

// setTimeout(() => {
//     console.log("Hello");
// }, 3000)

// setTimeout(() => {
//     console.log("Hello There");
// }, 5000)


setTimeout(() => {
    console.log("Hey");
    setTimeout(() => {
        console.log("Hello");
        setTimeout(() => {
            console.log("Hello There");
        }, 5000)
    }, 3000)
}, 1000)



function delay(time) {
    return new Promise((resolve) => {
        setTimeout(resolve, time);
    });
}

delay(1000)
    .then(() => {
        console.log("Hey");
        return delay(3000);
    })
    .then(() => {
        console.log("Hello");
        return delay(5000);
    })
    .then(() => {
        console.log("Hello There");
    });