const {Server}=require("socket.io");

const mongoose = require("mongoose");
const User = require("../models/user_model");
const Conversation = require("../models/conversation_model");
const Message = require("../models/message_model");

const initializeSocket=(server)=>{
    const io=new Server(server);

    io.on("connection",(socket)=>{
        console.log("Client connected:",socket.id);

        socket.on("register_user", async (userId) => {
            try {
                if (!mongoose.isObjectIdOrHexString(userId)) {
                    return socket.emit("chat_error", {
                        message: "Invalid user ID"
                    });
                }

                if (socket.data.userId) {
                    return socket.emit("chat_error", {
                        message: "Socket already registered"
                    });
                }

                const user = await User.findById(userId);

                if (!user) {
                    return socket.emit("chat_error", {
                        message: "User not found"
                    });
                }

                socket.data.userId = user._id.toString();

                console.log("User registered:", user.username);

                socket.emit("user_registered", {
                    userId: user._id,
                    username: user.username
                });

            } catch (error) {
                socket.emit("chat_error", {
                    message: "Failed to register user"
                });
            }
        });
                
        socket.on("join_room", async (conversationId) => {
            try {
                if (!socket.data.userId) {
                    return socket.emit("chat_error", {
                        message: "Register user first"
                    });
                }

                if (!mongoose.isObjectIdOrHexString(conversationId)) {
                    return socket.emit("chat_error", {
                        message: "Invalid conversation ID"
                    });
                }

                const conversation =await Conversation.findById(conversationId);

                if (!conversation) {
                    return socket.emit("chat_error", {
                        message: "Conversation not found"
                    });
                }

                const isParticipant = conversation.participants.some(
                    participant => participant.toString() === socket.data.userId
                );

                if (!isParticipant) {
                    return socket.emit("chat_error", {
                        message: "You are not a participant"
                    });
                }

                const roomId = conversation._id.toString();

                await socket.join(roomId);

                console.log(`User ${socket.data.userId} joined room ${roomId}`);

                socket.emit("room_joined", {conversationId: roomId});

            } catch (error) {
                socket.emit("chat_error", {
                    message: "Failed to join room"
                });
            }
        });

        socket.on("leave_room", async (conversationId) => {
            try {
                if (!mongoose.isObjectIdOrHexString(conversationId)) {
                    return socket.emit("chat_error", {
                        message: "Invalid conversation ID"
                    });
                }

                const roomId = conversationId.toLowerCase();

                if (!socket.rooms.has(roomId)) {
                    return socket.emit("chat_error", {
                        message: "You have not joined this room"
                    });
                }

                await socket.leave(roomId);

                console.log(`User ${socket.data.userId} left room ${roomId}`);

                socket.emit("room_left", {
                    conversationId: roomId
                });

            } catch (error) {
                socket.emit("chat_error", {
                    message: "Failed to leave room"
                });
            }
        });

        
        socket.on("send_message", async (data) => {
            try {
                if (!socket.data.userId) {
                    return socket.emit("chat_error", {
                        message: "Register user first"
                    });
                }

                const { conversationId, content } = data || {};

                if (!mongoose.isObjectIdOrHexString(conversationId)) {
                    return socket.emit("chat_error", {
                        message: "Invalid conversation ID"
                    });
                }

                if (typeof content !== "string" || !content.trim()) {
                    return socket.emit("chat_error", {
                        message: "Message content is required"
                    });
                }

                if (content.trim().length > 1000) {
                    return socket.emit("chat_error", {
                        message: "Message cannot exceed 1000 characters"
                    });
                }

                const conversation =
                    await Conversation.findById(conversationId);

                if (!conversation) {
                    return socket.emit("chat_error", {
                        message: "Conversation not found"
                    });
                }

                const isParticipant = conversation.participants.some(
                    participant =>
                        participant.toString() === socket.data.userId
                );

                if (!isParticipant) {
                    return socket.emit("chat_error", {
                        message: "You are not a participant"
                    });
                }

                const roomId = conversation._id.toString();

                if (!socket.rooms.has(roomId)) {
                    return socket.emit("chat_error", {
                        message: "Join the conversation room first"
                    });
                }

                const message = await Message.create({
                    conversation: roomId,
                    sender: socket.data.userId,
                    content: content.trim()
                });

                await message.populate("sender", "username");

                io.to(roomId).emit("receive_message", message);

                console.log(
                    `Message sent in room ${roomId}`
                );

            } catch (error) {
                console.error("Message error:", error.message);

                socket.emit("chat_error", {
                    message: "Failed to send message"
                });
            }
        });

        socket.on("disconnect",()=>{
            console.log("Client disconnected:",socket.id);
        });
        
    });

    return io;
};

module.exports=initializeSocket;