const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt")
// user create
async function create(req,res){
const authModel = require("../models/auth.model");
    
const {username,email,password} = req.body;
 if(!username || !email ||!password){
     res.status(401).json({message:"are three form required to fill"})
   }  
const hash = await bcrypt.hash(password,10)

const user =  await authModel.create({
    username,email,password:hash
   })

   const token = jwt.sign({
    id:user._id,
   },process.env.token)

   res.cookie("token",token)
  
res.status(201).json({message:"user created successfully",user})

}

// register user
async function register(req,res){
    const authModel = require("../models/auth.model");
    const {identifyer,password} = req.body
    const user = await authModel.findOne({
        $or:[{username:identifyer},{email:identifyer}]
    })
    if(!user){
        return res.status(400).json({message:"user does not exist"})
    }
   
    const decoded = await bcrypt.compare(password,user.password);
    if (!decoded) {
        return res.status(401).json({ message: "Password is wrong" });
    }
 
     const token = jwt.sign({
       id:user._id
     },process.env.token)
     res.cookie("token",token)
     res.status(200).json({message:"user login successfully",user})
}

//logout
function logout(req,res){
    res.clearCookie("token");
    res.status(200).json({message:"user ougout successfully"})
}

module.exports = {create,register,logout}
//