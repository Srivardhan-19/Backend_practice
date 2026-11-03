const express=require("express");
const router=express.Router();

const resourceController=require("../controllers/resourceController");

router
    .route("/")
    .post(resourceController.createResource)
    .get(resourceController.getAllResources);

router
    .route("/:id")
    .get(resourceController.getResourceById)
    .patch(resourceController.updateResource)
    .delete(resourceController.deleteResource);

module.exports=router;