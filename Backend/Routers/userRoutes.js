import { Router } from "express";
import { Register, Login, Logout, bookmark, getMyProfile, getOthersProfile, follow, unfollow } from "../Controllers/userController.js";
import isAuthenticated from "../Middleware/auth.js";

const userrouter = Router();

userrouter.post("/register", Register);
userrouter.post("/login", Login);
userrouter.post("/logout", Logout);
userrouter.put("/bookmark/:id",isAuthenticated,bookmark);
userrouter.get("/profile/:id", isAuthenticated, getMyProfile);
userrouter.get('/otherusers/:id', isAuthenticated, getOthersProfile)
userrouter.post("/follow/:id", isAuthenticated, follow);
userrouter.post("/unfollow/:id", isAuthenticated, unfollow);

export default userrouter;