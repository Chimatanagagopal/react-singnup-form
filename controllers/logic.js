const express=require("express")
const bcrypt=require("bcrypt")
const { default: mongoose } = require("mongoose")
const app=express()
const newmodel=require("../models/scemadb")
// app.use(express.json())
const posting=async (req,res) =>{
    try{
         const {name,email,password} = req.body
         const newpassword=await bcrypt.hash(password,10)
        const user= await newmodel.create({
            name,
            email,
           password: newpassword, phone:req.body.phone
         });
         res.json({ message: "Data received", newBlog: {
             id: user._id,
        name: user.name,
        email: user.email,
        password: user.password,
         } })
    }
    catch(err){
        console.log(err)
    }
    
}
const gettingdata=async (req,res)=>{
    const data=await newmodel.find()
    res.send(data)
    console.log(data)
}

const putting=async (req,res) =>{
    try{
        const id=req.params.id
         const {name,email,password} = req.body
         const newpassword=await bcrypt.hash(password,10)
        const user= await newmodel.findByIdAndUpdate(id,{
            name,
            email,
           password: newpassword,
         },{ new: true });
         res.json({ message: "Data received", newBlog: {
             id: user._id,
        name: user.name,
        email: user.email,
        password: user.password,
         }, })
    }
    catch(err){
        console.log(err)
         res.status(500).json({ message: "Error updating user" });
    }
    
}


module.exports={posting,gettingdata,putting}