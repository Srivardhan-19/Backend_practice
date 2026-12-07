const express=require("express");
const router=express.Router();

const bookingController=require("../controllers/bookingController");

router
    .route("/")
    .post(bookingController.createBooking)
    .get(bookingController.getAllBookings);

router
    .route("/:id")
    .get(bookingController.getBookingById);

router
    .route("/:id/cancel")
    .patch(bookingController.cancelBooking);

module.exports=router;