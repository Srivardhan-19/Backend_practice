const express=require("express");
const app=express();

const resourceRoutes=require("./routes/resourceRoutes");

app.use(express.json());
app.use("/api/resources",resourceRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Booking System API is running"
    });
});

module.exports=app;