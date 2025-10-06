import {
  getAllTwits,
  getOneTwit,
  createTwits,
  deleteTwit,
} from "@/controllers/twit/twit.controller";
import { Router } from "express";

export const twitRouter = Router();

twitRouter.get("/", getAllTwits);
twitRouter.get("/:id", getOneTwit);
twitRouter.post("/", createTwits);
twitRouter.delete("/:id", deleteTwit);
