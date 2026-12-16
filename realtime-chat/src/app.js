const express=require('express');
const userRoutes=require("./routes/user_routes");
const conversationRoutes=require("./routes/conversation_routes");
const messageRoutes = require("./routes/message_routes");

const path = require("path");

const app=express();

app.use(express.json());

app.use("/api/users",userRoutes);
app.use("/api/conversations",conversationRoutes);
app.use("/api/messages", messageRoutes);

app.get('/',(req,res)=>{
    res.status(200).json({message: "Real-Time Chat Backend is running"});
});

app.get("/test", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );
});

module.exports=app;