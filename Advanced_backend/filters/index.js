const express = require('express')
const app = express()
const z = require('zod')
const jobDetails = require('./job_details')
const { _max } = require('zod/v4/core')
app.use(express.json())

// ============Pagination========================================
const arr = [2, 4, 1, 5, 4, 7, 6, 5, 3, 9, 5, 3, 2, 4, 6, 7, 4, 3]

app.get("/jobs/:page/:limit", (req, res) => {
    // const page = req.params.page
    // const limit = req.params.limit

    const zodSchema = z.object({
        page: z.coerce.number().int().positive(),
        limit: z.coerce.number().int().positive().max(4)
        //coerce - Because Express sends route parameters as strings, and Zod converts them into numbers
    })

    const zodparsing = zodSchema.safeParse(req.params)

    if (zodparsing.success) {
        const {page , limit} = zodparsing.data //Use validated data instead of original data

        let ans = ""
        for (let i = (page * limit) - limit; i < page * limit; i++) {
            if (i < arr.length) {
                ans += arr[i] + " "
            } else {
                break
            }
        }
        res.json({
            result: ans
        })
    }else{
        res.json({
            result: zodparsing.error
        })
    }
})
// ============Pagination========================================

// ============Filters========================================
// 1. Find all jobs located in Delhi.
// 2. Find jobs with a salary greater than ₹60,000.
// 3. Find jobs located in Delhi with a salary greater than or equal to ₹50,000.
// 4. Find all React Developer jobs.
// 5. Sort all jobs by salary in ascending order.
// 6. Sort all jobs by salary in descending order.
// 7. Find jobs in Bangalore with salary between ₹50,000 and ₹80,000.

// 1. Find all jobs located in Delhi.
app.get("/job",(req,res)=>{
    const location = req.body.location
    let filteredJobs = []

    for(let i=0;i<jobDetails.length;i++){
        if(jobDetails[i].location === location){
            filteredJobs.push(jobDetails[i])
        }
    }

    res.json({
        allJobs : filteredJobs
    })
})

// 2. Find jobs with a salary greater than ₹60,000.
app.get("/job/:salary",(req,res)=>{
    const salary = req.params.salary
    let filteredJobs = []

    for(let i=0;i<jobDetails.length;i++){
        if(jobDetails[i].salary >= salary ){
            filteredJobs.push(jobDetails[i])
        }
    }

    res.json({
        allJobs : filteredJobs
    })
})


// 3. Find jobs located in Delhi with a salary greater than or equal to ₹50,000.
app.get("/job/:location/:salary",(req,res)=>{
    const salary = req.params.salary
    const location = req.params.location
    let filteredJobs = []

    for(let i=0;i<jobDetails.length;i++){
        if(jobDetails[i].location === location && jobDetails[i].salary >= salary ){
            filteredJobs.push(jobDetails[i])
        }
    }

    res.json({
        allJobs : filteredJobs
    })
})





// ============Filters========================================

app.listen(1500)
