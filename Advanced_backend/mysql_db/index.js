const express = require('express')
const mySql = require('./db')
const app = express();

app.use(express.json())

//========= Check database connection==================
async function checkDb() {
    try {
        const connection = await mySql.getConnection();
        console.log(connection);
        console.log("Database connected");
        connection.release();
    } catch (err) {
        console.log(err);
    }
}
checkDb()
//========= API ==================
app.post('/signup', async (req, res) => {
    try {
        // const { id, name, salary } = req.body;
        const id = req.body.id;
        const name = req.body.name
        const salary = req.body.salary

        const sql = `INSERT INTO employee (emp_id, emp_name, emp_salary) VALUES (? , ? , ?)`;

        //below id name salary fills above ? marks
        const [result] = await mySql.execute(sql, [
            id,
            name,
            salary
        ]);

        // result = [
        //     "userId" = {
        //         "fieldCount": 0,
        //         "affectedRows": 1,
        //         "insertId": 0,
        //         "info": "",
        //         "serverStatus": 2,
        //         "warningStatus": 0,
        //         "changedRows": 0 }
        //     ]


        res.status(201).json({
            message: "User created successfully",
            userId: result
        });

    } catch (err) {
        res.status(500).json({
            message: err
        });
    }
});

app.post("/signin", async (req, res) => {
    try {
        const { id } = req.body
        const sql = `select * from employee where emp_id = ?`
        const [data] = await mySql.execute(sql, [id])
        res.status(200).json({
            name: "hello " + data[0]["emp_name"],
            data: data
        })
    } catch (error) {
        res.status(500).json({
            message: error
        })
    }
});

//========= API==================
app.listen(1234)
// connection.connect(function (err) {
//     if (err) throw err;
//     console.log("Connected!");
// });

// // executing connection
// connection.connect(function (err) {
//     if (err) {
//         console.log("error occurred while connecting");
//     } else {
//         console.log("connection created with mysql successfully");
//     }
// });

// app.get("/demo",(req,res)=>{
//     res.send("<center><h1>Hello demo</h1></center>")
// })

// app.post("/create", async (req, res, next) => {
//     try {
//         res.status(200).json(await employee.create(req.body));
//     } catch (err) {
//         next(err);
//     }
// }
// );

// // get employee by id
// app.get("/all", async (req, res, next) => {
//     try {
//         const emp = await employee.getAllEmployees(req);
//         res.json(emp);
//     } catch (err) {
//         console.error(`Error while getting Records `, err.message);
//         next(err);
//     }
// });

// //update employee by id
// app.put("/:id", async (req, res, next) => {
//     try {
//         const emp = await employee.update(req.params.id, req.body);
//         res.json(emp);
//     } catch (err) {
//         console.error(`Error while getting Records `, err.message);
//         next(err);
//     }
// });

// // Delete employee by id
// app.delete("/:id", async (req, res, next) => {
//     try {
//         const emp = await employee.remove(req.params.id);
//         res.json(emp);
//     } catch (err) {
//         console.error(`Error while getting Records `, err.message);
//         next(err);
//     }
// });

