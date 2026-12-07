const mongoose=require("mongoose");

const bookingSchema=new mongoose.Schema({
    customerName:{
        type:String,
        required:true,
        trim:true
    },
    customerEmail:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"]
    },
    resource:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Resource",
        required:true
    },
    startAt:{
        type:Date,
        required:true
    },
    endAt:{
        type:Date,
        required:true,
        validate: {
            validator: function(value) {
                return value > this.startAt;
            },
            message: "End time must be after start time"
        }
    },
    status:{
        type:String,
        enum:["confirmed","cancelled","completed"],
        default:"confirmed"
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model("Booking",bookingSchema);