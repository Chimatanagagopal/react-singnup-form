require('dotenv').config();
const path=require("path")
const fs=require("fs")
const PORT=process.env.PORT
const express=require("express")
const cors = require("cors");
const URI=process.env.URI
const Bolg=require('./models/scemadb')
const { default: mongoose } = require('mongoose');
const app=express()
const myRouter=require('./routers/routers')
app.use(express.json())
app.use(cors());
app.listen(PORT,()=>console.log(`server is runnung  http://localhost:${PORT}`))
const router=express.Router()
app.use('/api', myRouter);
const connect =async ()=>{
    try{
         await mongoose.connect(URI)
         console.log("mongodb connteced")
    }
    catch(err){
        console.log(err)
    }
   
}
connect()
