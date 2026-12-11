const express = require('express');
const router = express.Router();

const ConversationController = require('../controllers/conversationController');

router.post("/",ConversationController.createConversation);
router.get("/user/:userId",ConversationController.getUserConversations);
router.get("/:id",ConversationController.getConversationById);

module.exports = router;