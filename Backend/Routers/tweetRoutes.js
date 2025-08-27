import { Router } from "express";
import { createTweet, deleteTweet, getAllTweets, getFollowingTweets, likeOrDislike } from "../Controllers/tweetController.js";
import isAuthenticated from "../Middleware/auth.js";

const tweetRouter = Router();
tweetRouter.post("/create", isAuthenticated, createTweet)
tweetRouter.delete("/delete/:id", isAuthenticated, deleteTweet)
tweetRouter.put("/like/:id", isAuthenticated, likeOrDislike)
tweetRouter.get("/alltweets/:id", isAuthenticated, getAllTweets)
tweetRouter.get("/followingtweets/:id", isAuthenticated, getFollowingTweets)
export default tweetRouter;