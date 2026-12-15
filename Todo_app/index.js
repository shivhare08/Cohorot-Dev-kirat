const express = require('express')
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

todo_details = []

app.get('/todos' ,(req, res) => {
    // todo_id = req.body.id;
    // res.send(todo_details[todo_id - 1]);
    //res.json(todo_details)  //send data in json format over HTTP
    // res.send(todo_details)
    res.json(todo_details)
})

app.post('/add',(req, res) => {
    const { name, desc } = req.body

    const data = {
        todo_id: todo_details.length + 1,
        name: name,
        desc: desc
    }
    todo_details.push(data)
    res.send("Todo is added in the list")
})

app.delete('/delete', (req, res) => {
    
})

app.patch('/edit',(req,res)=>{
    const id = req.body.id
    const name = req.body.name
    const desc = req.body.desc

    todo_details[id-1].name = name
    todo_details[id-1].desc = desc

    res.send(`data has been updated ${todo_details[id-1]}`)
})


//params && query practise
app.get("/params/:id",(req,res)=>{
    res.send(req.params.id)
})

app.get("/query",(req,res)=>{
    res.send(req.query.id)
})

app.listen(3000)

