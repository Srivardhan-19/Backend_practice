const mongoose=require("mongoose");

const converstionSchema=new mongoose.Schema({
    participants:{
        type:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        }],
        validate:{
            validator:function(participants){
                return participants.length===2 && participants[0].toString()!==participants[1].toString();
            },
            message:"Conversation must have two distinct participants"
        }
    },
    conversationKey:{
        type:String,
        required:true,
        unique:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model("Conversation",converstionSchema);