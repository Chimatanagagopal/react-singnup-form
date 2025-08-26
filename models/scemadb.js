const mongoose=require('mongoose')
const blogschema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
     email:{
        type:String,
        required:true
    },
     password:{
        type:String,
        required:true
    }
})
const newmodel=mongoose.model("blog",blogschema)

module.exports = newmodel;