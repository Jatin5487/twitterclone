import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./Config/db.js";
import userrouter from "./Routers/userRoutes.js";
import tweetRouter from "./Routers/tweetRoutes.js";
import isAuthenticated from "./Middleware/auth.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(cookieParser());

const corsOptions = {
    origin:"http://localhost:5173",
    credentials: true
}
app.use(cors(corsOptions))

connectDB();

app.use("/api/v1/user", userrouter)
// app.use(isAuthenticated)
app.use("/api/v1/tweet", tweetRouter)


app.get("/", (req, res)=>{
 console.log("setup done");
 res.send("request send")
});

const port = process.env.PORT || 8080
app.listen(port, ()=>{
    console.log(`server is up and running on port ${port}`);
    
})