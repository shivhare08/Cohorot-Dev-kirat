const express = require('express')
const app = express()
app.use(express.json())

app.post('/signup', (req, res, forerror) => {
    const username = req.body.u
    const password = req.body.p

    if (username == "shashank" && password == "123") {
        res.json({
            message:"done hogya bhai"
        })
    } else {
        forerror(new Error("kuch to gadbad h jetha"))
    }
})

//3rd paramter(forerror) is for the sennding the error messages to whereeeve you need
app.post('/signin', (req, res , forerror) => {

    const username = req.body.u
    const password = req.body.p

    if (username == "shashank" && password == "123") {
        res.json({
            message:"done hogya bhai"
        })
    } else {
        forerror(new Error())
    }

})

//always after all the routes
app.use((error, req, res, next) => {
    res.status(500).json({
        success: false,
        message: error.message || "Something went wrong"
    });
});


app.listen(1000)