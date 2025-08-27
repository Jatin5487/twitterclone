import jwt from "jsonwebtoken";
import "dotenv/config"

const isAuthenticated = (req, res, next)=>{

try {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"user not authenticated",
            success:false
        })
    }
    const data = jwt.verify(token, process.env.JWT_SECRET_KEY)
    req.user = data.UserId;
   
    console.log(data);
    console.log("Token from cookie:", token);
 next();
    
} catch (error) {
       return res.status(401).json({
      success: false,
      message: "Invalid token – " + error.message
        }); 
}
}
export default isAuthenticated;