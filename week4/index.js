const express = require('express')
const app = express();

app.use(express.json())

// app.use((req,res,next)=>{
//     console.log("Middleware 1")
//     next();
// })

// app.use((req,res,next)=>{
//     console.log("Middleware 2")
//     next()
// })

// app.use((req,res,next)=>{
//     console.log("Middleware 3")
//     next()
// })

app.get('/',(req,res)=>{
    res.send("Hey authentication is done")
})

app.get('/check',(req,res)=>{
    const name = req.query.name
    const age = req.query.age

    res.json({
        name : "Hey " + name,
        age : "my age is " + age 
    })
})

//creating the middleware for logging the number of request on a server
let login_times = 0;
function login_control(req,res,next){
    if(req.body.username == "shivhare08" && req.body.password == "qwerty08"){
        login_times++;
        next();
    }else{
        res.json({
            message:"wrong credentials",
            total_time:login_times
        })
    }
}

//creating the middleware for logging limit on a server
function login_control_limit(req,res,next){
    if(login_times < 2){
        next()
    }else{
        res.json({
            message:"limit has been crossed to login in a day sorry",
            total_time:login_times
        })
    }
}



app.post("/login",login_control_limit,login_control,(req,res)=>{
    res.json({
        message:"welcome " + req.body.username,
        total_time:login_times
    })
})

app.get("/params/:a/:b",(req,res)=>{
    res.json({
        message:parseInt(req.params.a) + parseInt(req.params.b)
    })
})

app.listen(3001)