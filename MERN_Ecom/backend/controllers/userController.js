import handleAsyncError from "../middleware/handleAsyncError.js";
import { sendToken } from "../models/jwtTokwn.js";
import User from "../models/userModel.js";
import HandleError from "../utils/handleError.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from 'crypto';
import {v2 as cloudinary} from 'cloudinary';

// Register User
export const registerUser = handleAsyncError(async (req, res, next) => {
    const { name, email, password, avatar } = req.body;
    const myCloud = await cloudinary.uploader.upload(avatar,{
        folder:'avatars',
        width:150,
        crop:'scale'
    })
    const user = await User.create({
        name,
        email,
        password,
        avatar: {
            public_id:myCloud.public_id,
            url:myCloud.secure_url
        }
    })
    sendToken(user, 201, res);
})

// Login User
export const loginUser = handleAsyncError(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new HandleError("Email and Password cannot be empty"))
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        return next(new HandleError("invalid Email or Password", 400))
    }
    const isPasswordValid = await user.verifyPassword(password);
    if (!isPasswordValid) {
        return next(new HandleError("invalid Email or Password", 400))
    }
    sendToken(user, 200, res)
})

// Logout User
export const logout = handleAsyncError(async (req, res, next) => {
    res.cookie('token', null, {
        expires: new Date(Date.now()),
        httpOnly: true
    })
    res.status(200).json({
        success: true,
        message: "Successfully logged out"
    })
})

//Forgot Password Reset Link
export const requestPaaswordReset = handleAsyncError(
    async (req, res, next) => {
        const { email } = req.body;
        const user = await User.findOne({ email })
        if (!user) {
            return next(new HandleError("user doesn't exist", 400))
        }
        let resetToken;
        try {
            resetToken = user.generatePasswordResetToken();
            await user.save({ validateBeforeSave: false });

        } catch (error) {
            console.log(`Error ${error}`);
            return next(new HandleError('Colud not save reset Token, please try again later', 400))
        }

        const resetPasswordURL = `${req.protocol}://${req.get("host")}/reset/${resetToken}`
        const message = `Use the following link to reset your password
        : ${resetPasswordURL}. \n\n if you didn't request a password reset, please ignore the mail`
        try {
            //send Email functionality
            await sendEmail({
                email: user.email,
                subject: 'Password Reset Request',
                message
            })
            res.status(200).json({
                success: true,
                message: `Email sent to ${user.email} successfully`
            })
        } catch (error) {
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save({ validateBeforeSave: false });
            return next(new HandleError('Email coud not be send , please try again later', 500))
        }
    }
)


//Reset passsword
export const resetPassword = handleAsyncError(async (req, res, next) => {
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex')
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire: { $gt: Date.now() }
    })
    if (!user) {
        return next(new HandleError('Reset Password Token is invalid or has been expired', 404))
    }
    const { password, confirmPassword } = req.body;
    if (password !== confirmPassword) {
        return next(new HandleError('Password does not match', 404))
    }
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    sendToken(user, 201, res);
})

//Getting user details
export const getUserDetails = handleAsyncError(async (req, res, next) => {
    const user = await User.findById(req.user.id);
    res.status(200).json({
        success: true,
        user
    })
})

// User Password update
export const updatePassword = handleAsyncError(async (req, res, next) => {
    const { oldPassword, newPassword, confirmPassword } = req.body;
    const user = await User.findById(req.user.id).select('+password')
    const checkPasswordMatch = await user.verifyPassword(oldPassword)
    if (!checkPasswordMatch) {
        return next(new HandleError('Old Password is incorrect', 400))
    }
    if (newPassword !== confirmPassword) {
        return next(new HandleError('Password does not match', 400))
    }
    user.password = newPassword;
    await user.save();
    sendToken(user, 200, res);
})

// Profile UPDATE
export const updateProfile = handleAsyncError(async (req, res, next) => {
    const { name, email,avatar } = req.body;
    const updateUserDetails = {
        name: name,
        email: email
    }
    if(avatar !== ""){
        const user=await User.findById(req.user.id);
        const imageId = user.avatar.public_id;
        await cloudinary.uploader.destroy(imageId)
        const myCloud=await cloudinary.uploader.upload(avatar,{
            folder:'avatars',
            width:150,
            crop:'scale'
        })
        updateUserDetails.avatar={
            public_id:myCloud.public_id,
            url:myCloud.secure_url
        }
    }
    const user = await User.findOneAndUpdate(req.user._id, updateUserDetails, {
        new: true,
        runValidators:true
    })
    res.status(200).json({
        success: true,
        message:"Profile Updated Successfully",
        user
    })
})



//Admin - Get All User
export const getUsersList = handleAsyncError(async (req,res,next)=>{
    const users = await User.find();
    res.status(200).json({
        success:true,
        users
    })
})

//Admin Get Single SUer
export const getSingleUser = handleAsyncError(async (req,res,next)=>{
    const user=await User.findById(req.params.id);
    if(!user){
        return next(new HandleError("User does not exits",400))
    }
    res.status(200).json({
        success:true,
        user
    })
})

//Admin - Updaye user Role
export const updateUserRole = handleAsyncError(async (req,res,next)=>{
    const {role} = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, (role),{
        new:true,
        runValidators:true
    })
    if(!user){
        return next(new HandleError("User does not exits",400))
    }
    res.status(200).json({
        success:true,
        message:"User Profile Updated successfully"
    })
})

//Admin- Delete user Profile
export const deleteUser = handleAsyncError(async (req,res,next)=>{
    const user=await User.findByIdAndDelete(req.params.id);
    if(!user){
        return next(new HandleError("User does not exits",400))
    }
    res.status(200).json({
        success:true,
        message:"User Deleted Successfully"
    })
})