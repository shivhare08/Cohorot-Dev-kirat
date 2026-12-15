// const name = "shashank"
// var surname = "shivhare"
// let age = 24

function car() {
    const name = "shashank"
    var surname = "shivhare"
    let age = 24

}

//    console.log(name)   //referenceError
//    console.log(surname) //undefined
//    console.log(age)    //referenceError


if (true) {
    const name = "shashank"
    var surname = "shivhare"
    let age = 24
}

//console.log(surname)
//car();


// Object

let details = {
    name: "shashak",
    age: 24,
}

let arr = [details = {
    name: "shashak",
    age: 24,
}, details1 = {
    name: "kunal",
    age: 26,
}]

// console.log(arr[1].age);



const employees = [
    { id: 1, name: "Shashank", salary: 50000, age: 24 },
    { id: 2, name: "Rahul", salary: 30000, age: 25 },
    { id: 3, name: "Amit", salary: 60000, age: 28 },
    { id: 4, name: "Priya", salary: 40000, age: 23 }
];

const arr1 = employees.map((a) => {  //Definition: map() creates a new array by performing an operation on every element of the original array.
    // if(a.name == "Amit"){
    //     return
    // }

    console.log(a.age)
})

console.log(arr1);


const arr2 = employees.filter((a) => {  // Definition: filter() creates a new array containing only those elements that satisfy a given condition.
    // return a.age >24
    console.log(a.age)
})

console.log(arr2);


//reduce

let arr3 = [10, 20, 30, 20]

let val = arr3.reduce((a, b) => {
    return a + b;
}, 1)

console.log(val);

//4. find() – Find the first matching element
//Definition: find() returns the first element that satisfies the given condition.

console.log(arr3.includes(1));


//arrow function
const arrFun = (...numbers) => {    
    return numbers
}
console.log(arrFun(1, 2, 3, 4, 5, 6, 7, 8, 1));

let aa = [10, 20, 30, 40, 50]

aa = [100, ...aa, 30]

console.log(aa);
