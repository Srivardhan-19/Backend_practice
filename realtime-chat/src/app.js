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

app.use((req, res) => {
    return res.status(404).json({
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    console.error("Application error:", err.message);

    if (res.headersSent) {
        return next(err);
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON body"
        });
    }

    if (err.type === "entity.too.large") {
        return res.status(413).json({
            message: "Request body too large"
        });
    }

    return res.status(500).json({
        message: "Internal server error"
    });
});

module.exports=app;