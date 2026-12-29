import { use } from "react";
import User from "../models/userModel.js";
import HandleError from "../helper/handleError.js";
import { sendToken } from "../helper/jwtToken.js";
import { sendEmail } from "../helper/sendEmail.js";
import crypto from "crypto";
import { v2 as cloudinary } from "cloudinary";

//User Registration
export const registerUser = async (req, res, next) => {
  const { name, email, password, avatar } = req.body;
  if (!name || !email || !password) {
    return next(
      new HandleError("Name, email or password cannot be emptied", 404),
    );
  }

  const myCloud = await cloudinary.uploader.upload(avatar, {
    folder: "avatars",
    width: 150,
    crop: "scale",
  });

  console.log(myCloud);

  const user = await User.create({
    name,
    email,
    password,
    avatar: {
      public_id: myCloud.public_id,
      url: myCloud.secure_url,
    },
  });
  /*const token = user.getJwtToken();
  res.status(201).json({
    success: true,
    user,
    token,
  });*/
  sendToken(user, 201, res);
};

//User login
export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new HandleError("email or password cannot be emptied", 404));
  }
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new HandleError("Invalid email or password", 401));
  }
  const isValidPassword = await user.verifyPassword(password);
  if (!isValidPassword) {
    return next(new HandleError("Invalid Email or Password", 401));
  }
  sendToken(user, 200, res);
};

//User logout
export const logout = async (req, res, next) => {
  const options = {
    expires: new Date(Date.now()),
    httpOnly: true,
  };
  res.cookie("token", null, options);
  res.status(200).json({
    success: true,
    message: "Successfully logged out",
  });
};

/*
export const forgetPassword = async (req, res, next) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return next(new HandleError("User does not exists", 400));
  }

  let resetToken;
  try {
    resetToken = user.createPasswordResetToken();
    await user.save();
  } catch (error) {
    return next(
      new HandleError("Could not save reset token, Try again later..", 500),
    );
  }

  const resetPasswordUrl = `${req.protocol}://${req.host}/reset/${resetToken}`;
  const message = `Reset your password using link below: \n ${resetPasswordUrl}\n\n The link expires in 30 minutes.\n\nIf this wasn't you, Please ignore this message.`;

  try {
    await sendEmail({
      email: user.email,
      subject: "Password send request",
      message,
    });
    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email} successfully`,
    });
  } catch (error) {
    console.log(error);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiry = undefined;
    await user.save();
    return next(
      new HandleError("Email could not be sent Try again later...", 500),
    );
  }
};*/

//User forgetPassword
export const forgetPassword = async (req, res, next) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return next(new HandleError("User does not exists", 400));
  }

  let resetToken;
  try {
    resetToken = user.createPasswordResetToken();
    await user.save();
  } catch (error) {
    return next(
      new HandleError("Could not save reset token, Try again later..", 500),
    );
  }

  const resetPasswordUrl = `${req.protocol}://${req.host}/api/v1/reset/${resetToken}`;

  const message = `Reset your password using link below: \n ${resetPasswordUrl}\n\n The link expires in 30 minutes.\n\nIf this wasn't you, Please ignore this message.`;
  const messageHTML = `
<div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
  
  <div style="max-width: 500px; margin: auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
    
    <h2 style="color: #333333;">Password Reset Request</h2>
    
    <p>Hello,</p>
    
    <p>
      You requested to reset your password. Click the button below to continue:
    </p>
    
    <a 
      href="${resetPasswordUrl}" 
      style="
        display: inline-block;
        padding: 12px 20px;
        background-color: #007bff;
        color: #ffffff;
        text-decoration: none;
        border-radius: 5px;
        margin-top: 10px;
      "
    >
      Reset Password
    </a>
    
    <p style="margin-top: 20px;">
      Or copy and paste this link in your browser:
      <br>
      <a href="${resetPasswordUrl}">
        ${resetPasswordUrl}
      </a>
    </p>
    
    <p style="color: red; font-weight: bold;">
      This link will expire in 30 minutes.
    </p>
    
    <p>
      If you didn't request a password reset, please ignore this email.
    </p>
    
    <br>
    
    <p>
      Regards, <br>
      Your Website Team
    </p>
  
  </div>
  
</div>
`;
  try {
    await sendEmail({
      email: user.email,
      subject: "Password send request",
      message,
      htmlMessage: messageHTML,
    });
    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email} successfully`,
    });
  } catch (error) {
    console.log(error);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiry = undefined;
    await user.save({ validateBeforeSave: false });
    return next(
      new HandleError("Email could not be sent Try again later...", 500),
    );
  }
};

export const resetPassword = async (req, res, next) => {
  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");
  const user = await User.findOne({
    resetPasswordToken,
    resetPasswordExpiry: { $gt: Date.now() },
  });

  if (!user) {
    return next(new HandleError("Invalid or reset code expired", 400));
  }

  const { password, confirmPassword } = req.body;
  if (password !== confirmPassword) {
    return next(
      new HandleError(
        "Password doesn't match, Please ensure both password & confirmPassword",
        400,
      ),
    );
  }
  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpiry = undefined;
  await user.save();
  sendToken(user, 200, res);
};

export const profile = async (req, res, next) => {
  const user = await User.findById(req.user.id);
  res.status(200).json({
    success: true,
    user,
  });
};

export const updatePassword = async (req, res, next) => {
  const { oldPassword, newPassword, confirmPassword } = req.body;
  const user = await User.findById(req.user.id).select("+password");
  const isCorrect = await user.verifyPassword(oldPassword);
  if (!isCorrect) {
    return next(new HandleError("Incorrect Old Password", 400));
  }
  if (newPassword !== confirmPassword) {
    return next(
      new HandleError("newpassword doesn't match confirmpassword", 400),
    );
  }
  user.password = newPassword;
  await user.save();
  sendToken(user, 200, res);
};

export const updateProfile = async (req, res, next) => {
  const { name, email, avatar } = req.body;
  const updatedUserDetails = { name, email, avatar };
  if (avatar && avatar !== "") {
    const user = await User.findById(req.user.id);
    const imageId = user.avatar?.public_id;

    if (imageId) {
      await cloudinary.uploader.destroy(imageId);
    }
    const myCloud = await cloudinary.uploader.upload(avatar, {
      folder: "avatars",
      width: 150,
      crop: "scale",
    });

    updatedUserDetails.avatar = {
      public_id: myCloud.public_id,
      url: myCloud.secure_url,
    };
  }

  const user = await User.findByIdAndUpdate(req.user.id, updatedUserDetails, {
    new: true,
    runValidators: true,
  });
  res.status(200).json({
    success: true,
    message: "Profile updated Successfully",
    user,
  });
};

export const getUsers = async (req, res) => {
  const users = await User.find();
  res.status(200).json({
    success: true,
    users,
  });
};

export const getSingleUser = async (req, res, next) => {
  const id = req.params.id;
  const user = await User.findById(id);
  if (!user) {
    return next(new HandleError("User doesn't exists", 400));
  }
  res.status(200).json({
    success: true,
    user,
  });
};

export const updateUserRole = async (req, res, next) => {
  const { role } = req.body;
  const id = req.params.id;
  const updatedRole = { role };
  const user = await User.findByIdAndUpdate(id, updatedRole, {
    new: true,
  });
  if (!user) {
    return next(new HandleError("User doesn't exists", 400));
  }
  res.status(200).json({
    success: true,
    user,
  });
};

export const deleteUser = async (req, res, next) => {
  const id = req.params.id;
  const user = await User.findById(id);
  if (!user) {
    return next(new HandleError("User doesn't exists", 400));
  }
  res.status(200).json({
    success: true,
    message: "Delete the user Successfully",
  });
};
