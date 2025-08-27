import express from "express"
import UserModel from "../Models/UserModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config";


export const Register = async (req, res) => {
    try {
        const { name, username, email, password } = req.body;
        //basic validations
        if (!name || !username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
                success: false
            })
        }

        const existinguser = await UserModel.findOne({
            $or: [{ email }, { username }]
        })
        if (existinguser) {
            return res.status(409).json({
                message: "user already exists, please Login",
                success: false
            });
        }

        //Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)

        // ✅ Create new user
        await UserModel.create({
            name,
            username,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            success: true,
            message: "Account created successfully"
        })
    } catch (error) {
        console.log("Error:", error);
        res.status(400).json({
            success: false,
            message: "Server error",
        });

    }
}

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(401).json({
                message: "All fields are required",
                success: false
            })
        }


        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Incorrect email or password"
            })
        };

        const hashedPassword = req.body.password; // userinput password
        const userPassword = user.password; // DB Stored pasword

        const isSamePassword = await bcrypt.compare(hashedPassword, userPassword);
        if (!isSamePassword) {
            return res.status(401).json({
                success: false,
                message: "Incorrect username or passwod"
            })
        }
        const jwtData = {
            id: user._id,
            email: user.email
        }

        const token = jwt.sign(jwtData, process.env.JWT_SECRET_KEY, {
            expiresIn: "1d"
        })
        //httpOnly: true, maxAge: 24 * 60 * 60 * 1000 this line tell the browser thart cookies will last for a day maxAge in ms and http gives protection against xss..

        // Update lastLogin time--> this show till user.save if user first come then diff msg and if user comes 2nd time then diff message
        let welcomeMessage;
        if (!user.lastLogin) {
            welcomeMessage = `Welcome ${user.name}`
        } else {
            welcomeMessage = `Welcome Back ${user.name}`
        }
        user.lastLogin = new Date();
        await user.save();
        res.status(200).cookie("token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 }).json({
            success: true,
            message: welcomeMessage,
            user: {
                _id: user._id.toString(),
                name: user.name,
                username: user.username,
                email: user.email,
                followers: user.followers || [],
    following: user.following || []
            },
            token: token
        });


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    };
}

export const Logout = (req, res) => {
    return res.clearCookie("token").json({
        success: true,
        messgae: "user loggedOut successfully."
    })
    // clearCookie("token")--> at the place of this we write below code it same but this code is simpler..

    // cookie("token", "", { expiresIn: new Date(Date.now()) })
}

export const bookmark = async (req, res) => {
    try {
        const loggedInUserId = req.body.id
        const tweetId = req.params.id
        const user = await UserModel.findById(loggedInUserId)
        if (user.bookmarks.includes(tweetId)) {
            //remove
            await UserModel.findByIdAndUpdate(loggedInUserId, { $pull: { bookmarks: tweetId } });
            return res.status(200).json({
                message: "Removed from bookmarks",
                success: true
            })
        } else {
            // bookmark/save
            await UserModel.findByIdAndUpdate(loggedInUserId, { $push: { bookmarks: tweetId } });
            return res.status(200).json({
                message: "Saved to bookmark",
                success: true
            })
        }
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    }

}

export const getMyProfile = async (req, res) => {
    try {
        const id = req.params.id
        const user = await UserModel.findById(id).select("-password")
            .populate("followers", "name username email")
            .populate("following", "name username email");
        return res.status(200).json({ user })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    }
}

export const getOthersProfile = async (req, res) => {
    try {
        const { id } = req.params
        const otherusers = await UserModel.find({ _id: { $ne: id } }).select("-password")
        if (!otherusers) {
            return res.status(200).json({
                message: "Currently don't have any users",
                otherusers: []
            })
        };
        return res.status(200).json({
            otherusers
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    }
}

export const follow = async (req, res) => {
    try {
        const loggedInUserId = req.body.id
        const userId = req.params.id
        const loggedInUser = await UserModel.findById(loggedInUserId)
        const user = await UserModel.findById(userId)
        if (!user.followers.includes(loggedInUserId)) {
            await user.updateOne({ $push: { followers: loggedInUserId } }); //shubh id
            await loggedInUser.updateOne({ $push: { following: userId } }); //jatin id
        } else {
            return res.status(200).json({
                message: `User already followed ${user.name}`
            })
        }
        return res.status(200).json({
            message: `${loggedInUser.name} just follow to ${user.name}`,
            success: true
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    }
}

export const unfollow = async (req, res) => {
    try {
        const loggedInUserId = req.body.id
        const userId = req.params.id
        const loggedInUser = await UserModel.findById(loggedInUserId)
        const user = await UserModel.findById(userId)

        if (loggedInUser.following.includes(userId)) {
            await user.updateOne({ $pull: { followers: loggedInUserId } });
            await loggedInUser.updateOne({ $pull: { following: userId } });
        } else {
            return res.status(200).json({
                message: "User has not followed yet",
                success: true
            })
        }
        return res.status(200).json({
            message: `${loggedInUser.name} unfollow to ${user.name}`,
            success: true
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message,
            success: false
        })
    }
}