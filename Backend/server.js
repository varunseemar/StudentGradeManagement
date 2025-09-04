const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const studentRoutes = require("./routes/student.js");
const uploadRoutes = require("./routes/upload.js");
dotenv.config();
const Port = process.env.PORT || 3000;

const app = express();

app.use(cors({
    origin:"*"
}));
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))

app.use("/students", studentRoutes);
app.use("/uploads", uploadRoutes);

app.use((req,res,next)=>{
    const reqString = `${req.method} ${req.url} ${Date.now()}\n`
    fs.writeFileSync('log.txt',reqString,{flag:'a'},(err)=>{
        if(err){
            console.log(err)
        }
    })
    next();
})

app.use((err,req,res,next)=>{
    const errorString = `${req.method} ${req.url} ${Date.now()}\n`
    fs.writeFileSync('error.txt',errorString,{flag:'a'},(err)=>{
        if(err){
            console.log(err)
        }
    })
    res.status(500).send("Something Went Wrong");
    next();
})

app.listen(Port,()=>{
    mongoose.connect(process.env.MONGOOSE_URL)
    .then(()=>{
        console.log("DB Connected")
    })
    .catch((err)=>{
        console.log(err)
    })
    console.log(`Server Started at post ${Port}`)
})