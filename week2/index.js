class Rectangle {
    length;
    breadth;
    height;

    constructor(l, b, h) {
        this.length = l;
        this.breadth = b;
        this.height = h;
    }

    area() {
        console.log(this.length * this.breadth);
    }

    paremeter() {
        return 2 * (this.length + this.breadth);
    }
}

const ans = new Rectangle(2, 5, 10);
// ans.area();

//defining a promise is hard, using it very easy




// function main(){
//     console.log("hello");
// }

// setTimeout(main , 3000)

// console.log("End");



function promiseFun() {
    return new Promise((res, rej) => {
        let y = false
        if (y) {
            res("Yes resolved")
        } else {
            rej("Not resolved")
        }
    })
}

// promiseFun().then((res)=>{
//     console.log(res);
// }).catch((rej)=>{
//     console.log(rej);
// })

//autantication 

function LoginUser(email, password) {
    return new Promise((res, rej) => {
        console.log("Checking user credentials...");
        setTimeout(() => {
            if (email == "shivhares2002@gmail.com" && password == 12345) {
                res({
                    message : "Login successfully !",
                    message2 : "welcome"
                })
            } else {
                rej("Invalid credentials..")
            }
        }, 3000)

    })
}

LoginUser("shivhares2002@gmail.com", 12345).then((res) => {
    console.log(res.message2);
}).catch((rej) => {
    console.log(rej);
})



