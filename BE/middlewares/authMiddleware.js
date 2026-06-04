const jwt = require("jsonwebtoken");
const authMiddleware = (req,res,next)=>{
    const authHeader = req.headers.authorization;

    if(!authHeader)
    {
        return res.status(401).json({
            message:"token missing"
        })
    }

    const token = authHeader.split(" ")[1];
    console.log(token);
   try{

   
    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
    )
    console.log(decoded);
    req.user=decoded;
    next();
   }
    catch(error)
    {
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}
   module.exports = authMiddleware;
