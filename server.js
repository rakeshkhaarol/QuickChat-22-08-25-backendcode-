import express from 'express'
import "dotenv/config"
import cors from "cors"
import http, { createServer } from "http"
import { connect } from 'http2';
import { connectDB } from './lib/Db.js';
import { userRouter } from './routes/userRoutes.js';
import { messageRouter } from './routes/MessageRoutes.js';
import { Server } from 'socket.io';

//create express app and http server

const app = express();
const server = createServer(app)

//initialigetion soket.io sever
export const io = new Server(server, {
    cors: { origin: "*" }
})

//store online user
export const userSoketMap = {};//{userId:soketId}


io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId
    console.log("user connected", userId)


    if (userId) userSoketMap[userId] = socket.id

    //emit online users to all clinet
    io.emit("getOnlineUsers", Object.keys(userSoketMap));

    socket.on("disconnected", () => {
        console.log("user disconnected", userId)
        delete userSoketMap[userId]
        io.emit("getOnlineUsers", Object.keys(userSoketMap));
    })
})



//middilware setup
app.use(express.json({ limit: "4mb" }))
app.use(cors());

app.use("/api/status", (req, res) => res.send("server is live "))
app.use("/api/auth", userRouter)
app.use("/api/messages", messageRouter)

//connect to db
await connectDB()
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log("server is running:", PORT))
// mongodb+srv://rakeshkharol457:rakeshkharol124@quickchat.fmfg2fs.mongodb.net

