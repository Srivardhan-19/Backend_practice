const mongoose=require("mongoose");
const User=require("../models/user_model");

const createUser=async(req,res)=>{
    try{
        const {username}=req.body;

        if(typeof username!=="string" || !username.trim()){
            return res.status(400).json({message:"Username is required"});
        }

        const normalizedUsername=username.trim().toLowerCase();

        const existingUser=await User.findOne({username:normalizedUsername});
        if(existingUser){
            return res.status(409).json({message:"Username already exists"});
        }

        const user=await User.create({username:normalizedUsername});
        return res.status(201).json({message:"User created successfully",user});
    }catch(error){
        if(error.name==="ValidationError"){
            return res.status(400).json({message:error.message});
        }

        if(error.code===11000){
            return res.status(409).json({message:"Username already exists"});
        }

        return res.status(500).json({message:"Internal server error"});
    }
};

const getAllUsers=async(req,res)=>{
    try{
        const users=await User.find();

        return res.status(200).json({message:"Users retrieved successfully",count:users.length,users});
    }catch(error){
        return res.status(500).json({message:"Internal server error"});
    }
};

const getUserById=async(req,res)=>{
    try{
        const {id}=req.params;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({message:"Invalid user ID"});
        }

        const user=await User.findById(id);

        if(!user){
            return res.status(404).json({message:"User not found!"});
        }

        return res.status(200).json({message:"User retrieved successfully",user});
    }catch(error){
        return res.status(500).json({message:"Internal server error"});
    }
};

module.exports={createUser,getAllUsers,getUserById};