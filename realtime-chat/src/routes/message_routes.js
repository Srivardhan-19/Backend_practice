const express = require("express");

const {getConversationMessages} = require("../controllers/messageController");

const router = express.Router();

router.get("/:conversationId", getConversationMessages);

module.exports = router;