const jwt = require('jsonwebtoken')
const User = require('../Models/authModel.js')
const signToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRETKEY,{
        expiresIn:process.env.JWT_EXPIRES,
    });
};
exports.getAllUsers=async(req,res)=>{
    const users = await User.find();
    res.status(200).json({
        status:"success",
        users
    });
}
exports.login=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            status:"fail",
            message:"Please provide email and password"
        });
    }
    const user=await User.findOne({email}).select('+password');
    if(!user || !(await user.correctPassword(password, user.password))){
        return res.status(401).json({
            status:"fail",
            message:"Incorrect email or password"
        });
    }

    const token=signToken(user._id);
    res.status(200).json({
        status:"success",
        token,
        user:{
            name:user.name,
            email:user.email
        }
    });
}
exports.signup=async(req,res)=>{
    const {name, email, password, passwordConfirm, role} = req.body;
    const newUser = await User.create({name, email, password, passwordConfirm, role});
    const token = signToken(newUser._id);
    res.status(201).json({
        status:"success",
        token,
        user:{
            name:newUser.name,
            email:newUser.email
        }
    });
};