const express = require('express');
const app = express()

app.use(express.json())


const mongoose = require('mongoose');
mongoose.connect("mongodb+srv://prachibisen60_db_user:EdU2NxlwDlV4j8bL@cluster0.5sczxda.mongodb.net/")
.then(()=>{
    console.log("connection ho gya")
})

.catch((err)=>{
    console.log("connetion nhi hua",err)
})

const studentSchema = mongoose.Schema({
    name:String
})

const Student = mongoose.model("student",studentSchema)

app.post("/addstudent",(req,res)=>{
    let newstu = new Student({name: req.body.name})
    newstu.save()
    res.send(newstu)
})

app.get("/getstudent",async(req,res)=>{
    let allstu = await Student.find()
    res.send(allstu)
})
app.listen(5000,()=>{
   console.log("server is runing")
 })

// app.get("/home",(req,res)=>{
//     res.send("this is home")
// })

// app.get("/about",(req,res)=>{
//     res.send("this is about")
// })

//let studentlist = ["prachi", "dipali","chetna"]

// app.get("/student",(req,res)=>{
//     res.send(studentlist)
// })

// app.post("/addstu",(req,res)=>{
//     let newstu = req.body.name
//     studentlist.push(newstu)
//     res.send(studentlist)
// })

// app.put("/update/:id",(req,res)=>{
//     let newname = req.body.name
//     let id = req.params.id

//     studentlist[id] = newname

//     res.send(studentlist)
// })

// app.delete("/delete/:id",(req,res)=>{
//     let id = Number(req.params.id)
//     studentlist = studentlist.filter((ele,index)=>{
//         return index !== id
//     })
//     res.send(st
