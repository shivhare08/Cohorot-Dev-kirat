const express = require('express')
const cors = require('cors')
const z = require('zod')
const app = express()
app.use(express.json())
app.use(cors())

app.post("/registration",(req,res)=>{
    try{
        const name = req.body.n
        const email = req.body.e

        const zodSchema = z.object({
            n : z.string().min(4),
            e : z.email().min(6)
        })

        const parseData = zodSchema.safeParse(req.body)
        if(parseData.success){
            res.json({
                reason : parseData,
                message : "done"
            })
        }else{
            res.json({
                reason : parseData.error,
                message : "not done"
            })
        }

    }catch(e){
        console.log(e);
    }
})

app.listen(2000)