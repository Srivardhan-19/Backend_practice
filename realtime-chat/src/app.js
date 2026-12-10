const express=require('express');
const userRoutes=require("./routes/user_routes");

const app=express();

app.use(express.json());

app.use("/api/users",userRoutes);

app.get('/',(req,res)=>{
    res.status(200).json({message: "Real-Time Chat Backend is running"});
});

module.exports=app;