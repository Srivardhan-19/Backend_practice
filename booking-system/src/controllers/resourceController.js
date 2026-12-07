const Resource = require('../models/Resource');
const mongoose = require('mongoose');

module.exports.createResource=async(req,res)=>{
    try{
        const {name,description,location,capacity,pricePerHour} = req.body;
        const resource = new Resource({name,description,location,capacity,pricePerHour});
        await resource.save();
        return res.status(201).json({message:"Resource created successfully",resource:resource});
    }catch(error){
        if(error.name === 'ValidationError') {
            return res.status(400).json({message:"Validation error",error:error.message});
        }
        
        console.error("Error creating resource:",error);

        return res.status(500).json({message:"Internal server error",error:error.message});
    }
};

module.exports.getAllResources=async(req,res)=>{
    try{
        const resources=await Resource.find();
        return res.status(200).json({message: "Resources retrieved successfully",count:resources.length,resources:resources});
    }catch(error){
        return res.status(500).json({message:"Internal server error",error:error.message});
    }
};

module.exports.getResourceById=async(req,res)=>{
    try{
        let id=req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({message:"Invalid resource ID"});
        }
        const resource=await Resource.findById(id);
        if(!resource){
            return res.status(404).json({message:"Resource not found"});
        }
        return res.status(200).json({message: "Resource retrieved successfully", resource:resource});
    }catch(error){
        return res.status(500).json({message:"Internal server error",error:error.message});
    }
};

module.exports.updateResource=async(req,res)=>{
    try{
        let id=req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({message:"Invalid resource ID"});
        }
        const resource=await Resource.findById(id);
        if(!resource){
            return res.status(404).json({message:"Resource not found"});
        }
        const {name,description,location,capacity,pricePerHour} = req.body;
        if(name!==undefined) resource.name=name;
        if(description!==undefined) resource.description=description;
        if(location!==undefined) resource.location=location;
        if(capacity!==undefined) resource.capacity=capacity;
        if(pricePerHour!==undefined) resource.pricePerHour=pricePerHour;


        if (name === undefined &&
            description === undefined &&
            location === undefined &&
            capacity === undefined &&
            pricePerHour === undefined
        ){
            return res.status(400).json({ message: "No fields provided for update" });
        }
        await resource.save();
        
        return res.status(200).json({message: "Resource updated successfully", resource:resource});
    }catch(error){
        if(error.name === 'ValidationError') {
            return res.status(400).json({message:"Validation error",error:error.message});
        }
        
        console.error("Error updating resource:",error);

        return res.status(500).json({message:"Internal server error",error:error.message});
    }
};

module.exports.deleteResource=async(req,res)=>{
    try{
        let id=req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({message:"Invalid resource ID"});
        }

        const resource=await Resource.findById(id);
        if(!resource){
            return res.status(404).json({message:"Resource not found"});
        }

        if(!resource.isActive){
            return res.status(400).json({message:"Resource is already inactive"});
        }

        resource.isActive=false;
        await resource.save();

        return res.status(200).json({message: "Resource deactivated successfully", resource:resource});
    }catch(error){
        return res.status(500).json({message:"Internal server error",error:error.message});
    }
};


