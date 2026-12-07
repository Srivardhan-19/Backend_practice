const mongoose=require("mongoose");
const Booking=require("../models/Booking");
const Resource=require("../models/Resource");

module.exports.createBooking=async(req,res)=>{
    try{
        const {customerName,customerEmail,resource,startAt,endAt}=req.body;

        if (!customerName || !customerEmail || !resource || !startAt || !endAt) {
            return res.status(400).json({message: "All fields are required"});
        }

        if (!mongoose.Types.ObjectId.isValid(resource)) {
            return res.status(400).json({message: "Invalid resource ID"});
        }

        const existingResource = await Resource.findById(resource);
        if (!existingResource) {
            return res.status(404).json({message: "Resource not found"});
        }

        if(!existingResource.isActive){
            return res.status(400).json({message:"Selected resource is inactive"});
        }

        const startDate=new Date(startAt);
        const endDate=new Date(endAt);

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
            return res.status(400).json({message: "Invalid booking dates"});
        }

        if(startDate < new Date()){
            return res.status(400).json({message:"Booking start date cannot be in the past"});
        }

        if(endDate <= startDate){
            return res.status(400).json({message:"Booking end date must be after start date"});
        }

        const conflictingBooking = await Booking.findOne({
            resource: resource,
            status: "confirmed",
            startAt: { $lt: endDate },
            endAt: { $gt: startDate }
        });

        if (conflictingBooking) {
            return res.status(409).json({
            message: "Resource is already booked for the selected time slot"
            });
        }

        const booking=new Booking({customerName,customerEmail,resource,startAt:startDate,endAt:endDate});
        await booking.save();
        return res.status(201).json({message:"Booking created successfully",booking:booking});

    }catch(error){
        if(error.name === 'ValidationError') {
            return res.status(400).json({message:"Validation error",error:error.message});
        }
        
        console.error("Error creating booking:",error);

        return res.status(500).json({message:"Internal server error",error:error.message});
    }
};

module.exports.getAllBookings=async(req,res)=>{
    try{
        const bookings=await Booking.find().populate("resource","name location capacity pricePerHour");
        return res.status(200).json({message:"Bookings retrieved successfully",count:bookings.length,bookings:bookings});
    }catch(error){
        console.error("Error retrieving bookings:",error);
        return res.status(500).json({message:"Internal server error"});
    }
}

module.exports.getBookingById=async(req,res)=>{
    try{
        const id=req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({message:"Invalid booking ID"});
        }

        const booking=await Booking.findById(id).populate("resource","name location capacity pricePerHour");
        if(!booking){
            return res.status(404).json({message:"Booking not found"});
        }
        return res.status(200).json({message:"Booking retrieved successfully",booking:booking});
    }catch(error){
        console.error("Error retrieving booking:",error);
        return res.status(500).json({message:"Internal server error"});
    }
}

module.exports.cancelBooking=async(req,res)=>{
    try{
        const id=req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({message:"Invalid booking ID"});
        }

        const booking=await Booking.findById(id);
        if(!booking){
            return res.status(404).json({message:"Booking not found"});
        }

        if(booking.status==="cancelled"){
            return res.status(400).json({message:"Booking is already cancelled"});
        }

        if(booking.status==="completed"){
            return res.status(400).json({message:"Completed bookings cannot be cancelled"});
        }

        if(booking.startAt <= new Date()){
            return res.status(400).json({message:"Cannot cancel a booking that has already started"});
        }

        booking.status="cancelled";
        await booking.save();
        return res.status(200).json({message:"Booking cancelled successfully",booking:booking});
    }catch(error){
        console.error("Error cancelling booking:",error);
        return res.status(500).json({message:"Internal server error"});
    }
}