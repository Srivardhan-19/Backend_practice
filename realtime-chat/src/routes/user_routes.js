const express=require("express");

const router=express.Router();
const UserController=require("../controllers/userController");

router
    .route("/")
    .post(UserController.createUser)
    .get(UserController.getAllUsers);

router
    .route("/:id")
    .get(UserController.getUserById);

module.exports=router;