const mongoose=require("mongoose");

const resourceSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        trim:true
    },
    location:{
        type:String,
        required:true,
        trim:true
    },
    capacity:{
        type:Number,
        required:true,
        min:1
    },
    pricePerHour:{
        type:Number,
        required:true,
        min:0
    },
    isActive:{
        type:Boolean,
        default:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model("Resource",resourceSchema);