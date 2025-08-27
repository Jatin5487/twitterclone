import TweetModel from "../Models/TweetModel.js";
import UserModel from "../Models/UserModel.js";

export const createTweet = async (req, res) => {
    try {
        const { description, id } = req.body
        if (!description || !id) {
            return res.status(401).json({
                message: "All fields are required",
                success: false
            });
        };
        const user = await UserModel.findById(id).select("-password");
        await TweetModel.create({
            description,
            userId: id,
            userDetails:user
        })
        return res.status(201).json({
            message: "Tweet created",
            success: true
        });
    } catch (error) {
        return res.status(401).json({
            message: error.message,
            success: false
        });
    }
}

export const deleteTweet = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await TweetModel.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({
                message: "Tweet not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Tweet deleted successfully",
            success: true
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
}

export const likeOrDislike = async (req, res) => {
    try {
        const loggedInUserId = req.body.id;
        const tweetId = req.params.id;
        const tweet = await TweetModel.findById(tweetId);

        if (tweet.like.includes(loggedInUserId)) {
            //dislike
            await TweetModel.findByIdAndUpdate(tweetId, { $pull: { like: loggedInUserId } });
            return res.status(200).json({
                message: "user Disliked your tweet.",
                success: true
            })

        } else {
            //like
            await TweetModel.findByIdAndUpdate(tweetId, { $push: { like: loggedInUserId } });
            return res.status(200).json({
                message: "user liked your tweet.",
                success: true
            })
        }
    } catch (error) {
        return res.status(400).json({
            "message": error.message,
            success: false
        })
    }
}

export const getAllTweets = async (req, res) => {
    // loggedInUser ka tweet + following user tweet
    try {
        const id = req.params.id
        const loggedInUser = await UserModel.findById(id)
        const loggedInUserTweets = await TweetModel.find({ userId: id })
        const followingUserTweet = await Promise.all(loggedInUser.following.map((otherUserId) => {
            return TweetModel.find({ userId: otherUserId })
        }));
        return res.status(200).json({
            tweets: loggedInUserTweets.concat(...followingUserTweet),
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message,
            success: false
        })
    }
}

export const getFollowingTweets = async (req, res)=>{
    try {
        const id = req.params.id
        const loggedInUser = await UserModel.findById(id);
         const followingUserTweet = await Promise.all(loggedInUser.following.map((otherUsersId)=>{
            return TweetModel.find({userId:otherUsersId});
        }));
        return res.status(200).json({
            tweets:[].concat(...followingUserTweet)
        });
    } catch (error) {
        return res.status(400).json({
            message: error.message,
            success: false
        })
    }
}