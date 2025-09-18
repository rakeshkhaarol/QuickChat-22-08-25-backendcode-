import express from 'express';
import { protectRoute } from '../meddleware/Auth.js';
import markMessageAsSeen, { getMessages, getUsersForSideBar, sendMessage } from '../controllers/MessageController.js';


export const messageRouter = express.Router();


messageRouter.get("/users",protectRoute,getUsersForSideBar)
messageRouter.get("/:id",protectRoute,getMessages)
messageRouter.put("/mark/:id",protectRoute,markMessageAsSeen)
messageRouter.post("/send/:id",protectRoute,sendMessage)