const mongoose = require("mongoose");
const Message = require("../models/message_model");
const Conversation = require("../models/conversation_model");

const getConversationMessages = async (req, res) => {
    try {
        const { conversationId } = req.params;
        const { userId } = req.query;

        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 20);

        if (!mongoose.isObjectIdOrHexString(conversationId)) {
            return res.status(400).json({
                message: "Invalid conversation ID"
            });
        }

        if (!mongoose.isObjectIdOrHexString(userId)) {
            return res.status(400).json({
                message: "Invalid or missing user ID"
            });
        }

        if (!Number.isSafeInteger(page) || page < 1) {
            return res.status(400).json({
                message: "Invalid page number"
            });
        }

        if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
            return res.status(400).json({
                message: "Limit must be between 1 and 100"
            });
        }

        const skip = (page - 1) * limit;

        if (!Number.isSafeInteger(skip)) {
            return res.status(400).json({
                message: "Invalid pagination offset"
            });
        }

        const conversation =
            await Conversation.findById(conversationId);

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        const isParticipant = conversation.participants.some(
            participant =>
                participant.toString() === userId.toLowerCase()
        );

        if (!isParticipant) {
            return res.status(403).json({
                message: "You are not a participant"
            });
        }

        const totalMessages = await Message.countDocuments({
            conversation: conversationId
        });

        const messages = await Message.find({
            conversation: conversationId
        })
            .populate("sender", "username")
            .sort({ createdAt: -1, _id: -1 })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            message: "Messages retrieved successfully",
            count: messages.length,
            totalMessages,
            currentPage: page,
            totalPages: Math.ceil(totalMessages / limit),
            messages: messages.reverse()
        });

    } catch (error) {
        console.error("Message history error:", error.message);

        return res.status(500).json({
            message: "Failed to retrieve messages"
        });
    }
};

module.exports = {
    getConversationMessages
};