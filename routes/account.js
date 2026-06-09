import mongoose from "mongoose";
import { accountModel, userModel } from "../db.js";
import { zodAccountBalanceTransferSchema } from "../middlware.js";


async function addBalance(req,res){

    const balance = req.body.balance;
    const userId = req.userId;

    const findAccount = await accountModel.findOne({
        userId : new mongoose.Types.ObjectId(userId)
    })

    findAccount.balance += balance;

    await findAccount.save();

    res.status(200).json({
        message : "Balance has been added in your account",
        newBalance : findAccount.balance
    })


}

async function viewBalance(req,res){

    const userId = req.userId;

    const findAccount = await accountModel.findOne({
        userId : new mongoose.Types.ObjectId(userId)
    })

    res.status(200).json({
        message : "Current balance of the user is : ",
        Balance : findAccount.balance
    })

}

async function transferBalance(req,res){

    const result = zodAccountBalanceTransferSchema.safeParse(req.body);

    if(!result.success){
        return res.status(411).json({
            message : "Invalid input"
        })
    }

    const data = result.data;
    const { payeeUsername , balance } = data;

    const userId = req.userId;

    const yourAccount = await accountModel.findOne({
        userId : new mongoose.Types.ObjectId(userId)
    })

    if(yourAccount.balance < balance){
        return res.status(403).json({
            message : "Insufficient balance in your bank account"
        })
    }

    const payee = await userModel.findOne({
        username : payeeUsername
    })

    if(!payee){
        return res.status(411).json({
            message : "No user with this username exists"
        })
    }

    const payeeAccount = await accountModel.findOne({
        userId : new mongoose.Types.ObjectId(payee._id)
    })

    yourAccount.balance -= balance;
    payeeAccount.balance += balance;

    await yourAccount.save();
    await payeeAccount.save();


    res.status(200).json({
        message : "Balance transferred",
        currentBalance : yourAccount.balance
    })

}

export { viewBalance, transferBalance, addBalance };