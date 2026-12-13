const userModel = require("../models/user.model")
const jwt  = require("jsonwebtoken")
const emailService = require("../services/email.service")

async function userRegisterController (req, res){
    const {name,email,password} = req.body 
    const isExist = await userModel.findOne({
        email:email
    })
    if(isExist){
        return res.status(422).json({
            message : "User already exists",
            status : "failed"
        })
    }
    const user = await userModel.create({
        email,password,name
    })
    await emailService.sendRegistrationEmail(user.email, user.name)
    const token = jwt.sign({
        userId : user._id,
    },process.env.JWT_SECRET,{
        expiresIn : "3d"
    })
    res.cookie("token", token)
    res.status(201).json({
        _id :user._id,
        name:user.name,
        email:user.email,
        token:token
    })

}
async function userLoginController(req,res){
    const{email,password} = req.body
    const user = await userModel.findOne({
        email:email

    }).select("+password")
    if(!user){
        return res.status(404).json({
            message : "User not found",
            status : "failed"
        })
    }
    const isMatch = await user.comparePassword(password)
    if(!isMatch){
        return res.status(400).json({
            message : "Invalid credentials",
            status : "failed"
        })
    }
    const token = jwt.sign({
        userId : user._id,
    },process.env.JWT_SECRET,{
        expiresIn : "3d"
    })
    res.cookie("token", token)
    res.status(200).json({
        _id :user._id,
        name:user.name,
        email:user.email,
        token:token
    })

    
}





module.exports = {
    userRegisterController,
    userLoginController
}