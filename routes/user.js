import jwt from "jsonwebtoken"
import { zodUserSignUpSchema, zodUserSignInSchema } from "../middlware.js"
import { accountModel, userModel } from "../db.js";
import mongoose from "mongoose";

async function signUp(req,res){

    const result = zodUserSignUpSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            message : result.error
        })
    }

    const data = result.data;

    const username = data.username;
    const password = data.password;
    const firstName = data.firstName;
    const lastName = data.lastName;

    const isUser = await userModel.findOne({
        username : username
    })

    if(isUser){
        return res.status(402).json({
            message : "User with this username is already exist"
        })
    }

    const newUser = await userModel.create({
        username : username,
        password : password,
        firstName : firstName,
        lastName : lastName
    })

    const openAccount = await accountModel.create({
        userId : new mongoose.Types.ObjectId(newUser._id)
    })

    res.status(200).json({
        message : "Account is created"
    })
    
}

async function signIn(req,res){

    const result = zodUserSignInSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            message : result.error
        })
    }

    const data = result.data;

    const username = data.username;
    const password = data.password;

    const isUser = await userModel.findOne({
        username : username,
        password : password
    })



    if(!isUser){
        return res.status(402).json({
            message : "Invalid credentials"
        })
    }

    const token = jwt.sign({
        userId : isUser._id
    }, "SECRET_PASSWORD");

    // localStorage.setItem("token" , "Bearer " + token);

    res.status(200).json({
        message : "user is logged in",
        token : "Bearer " + token
    })

}

async function updateUser(req,res){

    const result = zodUserSignUpSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            message : result.error
        })
    }

    const data = result.data;
    const userId = req.userId;

    const username = data.username;
    const password = data.password;
    const firstName = data.firstName;
    const lastName = data.lastName;

    const isUser = await userModel.findOne({
        _id : userId
    })

    if(!isUser){
        return res.status(402).json({
            message : "Invalid credentials"
        })
    }

    const usernameExist = await userModel.findOne({
        username : username
    })

    if(usernameExist){
        return res.status(411).json({
            message : "User with this username is already exist, so try another username"
        })
    }
    
    isUser.username = username;
    isUser.password = password;
    isUser.firstName = firstName;
    isUser.lastName = lastName;

    await isUser.save();

    res.status(200).json({
        message : "Credentials are updated"
    })
}

async function getAll(req, res) {
  try {
    const allUsers = await userModel.find();

    if (!allUsers) {
      return res.status(500).json({
        error: "There was a problem in the database"
      });
    }

    // Use Promise.all to handle async inside map
    const usersWithBalance = await Promise.all(
      allUsers.map(async (u) => {
        const account = await accountModel.findOne({ userId: new mongoose.Types.ObjectId(u._id) });
        return {
          username: u.username,
          firstName: u.firstName,
          lastName: u.lastName,
          balance: account ? account.balance : 0 // fallback if no account found
        };
      })
    );

    res.status(200).json({ users: usersWithBalance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


export {signIn, signUp, updateUser, getAll}