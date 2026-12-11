const mongoose=require('mongoose');
const User=require('../models/user_model');
const Conversation=require('../models/conversation_model');

const createConversation=async(req,res)=>{
    try{
        const {userId1,userId2}=req.body;
        if(!userId1 || !userId2){
            return res.status(400).json({message:"Both user IDs are required"});
        }

        if(!mongoose.Types.ObjectId.isValid(userId1) || !mongoose.Types.ObjectId.isValid(userId2)){
            return res.status(400).json({message:"Invalid user IDs"});
        }

        const participants=[userId1.toLowerCase(),userId2.toLowerCase()].sort();

        if(participants[0]===participants[1]){
            return res.status(400).json({message:"Cannot create conversation with the same user"});
        }

        const users=await User.find({_id:{$in:participants}});
        if(users.length!==2){
            return res.status(404).json({message:"One or both users not found"});
        }

        const conversationKey=participants.join('_');

        const existingConversation=await Conversation.findOne({conversationKey});
        if(existingConversation){
            return res.status(409).json({message:"Conversation already exists",conversation:existingConversation});
        }

        const conversation=await Conversation.create({participants,conversationKey});
        return res.status(201).json({message:"Conversation created successfully",conversation});
    }catch(error){
        if(error.code===11000){
            return res.status(409).json({message:"Conversation already exists"});
        }
        return res.status(500).json({message:"Internal server error"});
    }
};

const getUserConversations=async(req,res)=>{
    try{
        const {userId}=req.params;

        if(!mongoose.isObjectIdOrHexString(userId)){
            return res.status(400).json({message:"Invalid user ID"});
        }

        const user=await User.findById(userId);
        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        const conversations=await Conversation.find({participants:userId}).populate('participants','username');
        return res.status(200).json({message:"Conversations retrieved successfully",count:conversations.length,conversations});
    }catch(error){
        return res.status(500).json({message:"Internal server error"});
    }
};

const getConversationById=async(req,res)=>{
    try{
        const {id}=req.params;

        if(!mongoose.isObjectIdOrHexString(id)){
            return res.status(400).json({message:"Invalid conversation ID"});
        }

        const conversation=await Conversation.findById(id).populate('participants','username');
        if(!conversation){
            return res.status(404).json({message:"Conversation not found"});
        }

        return res.status(200).json({message:"Conversation retrieved successfully",conversation});
    }catch(error){
        return res.status(500).json({message:"Internal server error"}); 
    }
}

module.exports={createConversation,getUserConversations,getConversationById};