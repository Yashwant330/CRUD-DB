let mongoose = require('mongoose');

let userSchema=new mongoose.Schema({
    name:String,
    email:String,
    mobile:Number,
    password:String,
},{
    timestamps:true
})

let userModel=mongoose.model('user',userSchema,'conquror')

module.exports=userModel