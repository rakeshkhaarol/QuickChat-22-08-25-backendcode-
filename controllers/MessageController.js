import Cloudnary from "../lib/Cloudnary.js";
import Message from "../models/Message.js"
import User from "../models/User.js"
import { io, userSoketMap } from "../server.js";

// Get users for sidebar
export const getUsersForSideBar = async (req, res) => {
    try {
        const userId = req.user._id;

        const filterUsers = await User.find({ _id: { $ne: userId } }).select("-password");

        // count unseen messages
        const unseenMessages = {};

        const promises = filterUsers.map(async (user) => {
            const message = await Message.find({
                senderId: user._id,
                receiverId: userId,
                seen: false
            });
            if (message.length > 0) {
                unseenMessages[user._id] = message.length;
            }
        });

        await Promise.all(promises); // ✅ fix

        res.json({ success: true, users: filterUsers, unseenMessages });
    } catch (err) {
        console.log(err.message);
        res.json({ success: false, message: err.message });
    }
};

// Get all messages for selected user
export const getMessages = async (req, res) => {
    try {
        const { id: selectedUserId } = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: selectedUserId },
                { senderId: selectedUserId, receiverId: myId }
            ]
        }).sort({ createdAt: 1 }); // optional: sort by time

        await Message.updateMany({ senderId, selectedUserId, receiverId, myId }, { seen: true })

        res.json({ success: true, messages });

    } catch (err) {
        console.log(err.message);
        res.json({ success: false, message: err.message });
    }
};


//api to mark message as seen using message id
const markMessageAsSeen = async () => {
    try {
        const { id } = req.params;
        await Message.findByIdAndUpdate(id, { seen: true });
        res.json({ success: true })
    } catch (err) {
        console.log(err.message);
        res.json({ success: false, message: err.message });
    }
}

export default markMessageAsSeen


//send message to selected user

export const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body;
        const receiverId = req.params.id;
        const senderId = req.user._id

        let imageUrl;
        if (image) {
            const uplodResponse = await Cloudnary.uploader.upload(image)
            imageUrl = uplodResponse.secure_url;

        }

        const newMessage = await Message.create({
            senderId,
            receiverId,
            text,
            image: imageUrl,
        })
        //emit new msg to the recevir socket
        const receiverSocketId = userSoketMap[receiverId];
        if (receiverId) {
            io.to(receiverSocketId).emit("newMessage", newMessage)
        }
        res.json({ success: true, newMessage })

    } catch (err) {
        console.log(err.message);
        res.json({ success: false, message: err.message });
    }
}