const express = require('express')
const bcrypt = require('bcrypt')
const saltRound = 10
const app = express()
app.use(express.json())

let users = []

app.post('/signup', async (req, res) => {
    const username = req.body.username
    const password = req.body.password

    const Hashpassword = await bcrypt.hash(password, saltRound)

    users.push({
        username: username,
        password: Hashpassword
    })

    res.json({
        password: Hashpassword,
        username: username
    })
})

app.post('/signin', async (req, res) => {
    const username = req.body.username
    const password = req.body.password

    const user_details = users.find((n) => n.username === username)

    if (!user_details) {
        return res.status(401).json({
            status: "Invalid credentials"
        });
    }

    const isMatch = await bcrypt.compare(password, user_details.password)

    if (isMatch) {
        res.json({
            status: "login done",
            user_details: user_details
        })
    } else {
        res.json({
            status: "wrong crdentials",
            isMatch : isMatch
        })
    }
})

app.listen(1000)