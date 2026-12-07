const express=require("express");
const app=express();

const resourceRoutes=require("./routes/resourceRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

app.use(express.json());
app.use("/api/resources",resourceRoutes);
app.use("/api/bookings",bookingRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Booking System API is running"
    });
});

module.exports=app;