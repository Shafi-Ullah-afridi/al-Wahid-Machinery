import express from "express";
import { getRules} from "../controller/chatController.js";

const chatRouter = express.Router();

chatRouter.get("/rules", getRules);


export default chatRouter;