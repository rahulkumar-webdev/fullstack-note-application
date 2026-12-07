function authMiddleware(req,res,next){
    const jwt = require("jsonwebtoken");
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"no token no entry"})
    }
    const decoded = jwt.verify(token,process.env.token);
    if(!decoded){
        return res.status(401).json({message:"invalid token"})
    }
 req.userId = decoded.id;
    next();
}

module.exports = {authMiddleware};