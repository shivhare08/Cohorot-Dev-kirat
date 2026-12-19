const express = require('express')
const app = express()
const jwt = require('jsonwebtoken')
const secret_key = "NkwupS*24#3$8"
app.use(express.json())

const users = []

function generateToken() {
    let options = [
        'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
        'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
        'U', 'V', 'W', 'X', 'Y', 'Z',
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'
    ];

    let token = ""
    for (let i = 0; i < 32; i++) {
        token += options[Math.floor([Math.random() * options.length])]
    }

    return token

}

function verifyUser(req, res, next) {
    const username = req.body.username
    const password = req.body.password

    // for (let i = 0; i < users.length; i++) {
    // if (users[i].username === username && users[i].password === password) {
    //     users[i].token = generateToken()
    //     req.token = users[i].token
    //     req.data = users[i]
    //     return next()
    // }
    // }

    valid_user = users.find(n => n.username === username && n.password === password)

    if (valid_user) {
        // valid_user.token = generateToken() 
        // req.token = valid_user.token
        // req.data = valid_user
        // return next()

        valid_user.token = jwt.sign({
            username: valid_user.username
        }, secret_key)
        req.token_banadiya = valid_user.token
        req.data = valid_user
        return next()

    }
    res.json({
        message: "User password or username is not correct"
    })
}

function auth(reqData, resData, aange) {
    const token = reqData.headers.authorization
    const valid = jwt.verify(token, secret_key)

    if (valid) {
        reqData.username = valid.username
        reqData.phone = valid.phone
        aange()
    } else {
        res.json({
            message: "user doesn't present"
        })
    }
}

app.post('/signup', (req, res) => {
    const username = req.body.username
    const password = req.body.password

    users.push({
        username: username,
        password: password
    })

    res.json({
        message: "signup successfully"
    }) 
    
    //sending response to headers
    res.header("Username?" , req.username)
    res.header("phone?",req.phone)



})

app.post('/signin', (req, res) => {

    const username = req.body.username
    const password = req.body.password

    valid_user = users.find(n => n.username === username && n.password === password)

    if (valid_user) {
        const token_banadiya = jwt.sign({
            username: username,
            phone: 626908457
        }, secret_key)

        res.json({
            message: "Welcome " + username,
            token: token_banadiya
        })

        return
    }

    res.json({
        message: "User password or username is not correct"
    })
})

app.get('/me', auth, (req, res) => {
    res.json({
        username: req.username,
        phone: req.phone
    })
})

app.listen(5000);