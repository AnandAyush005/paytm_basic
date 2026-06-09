import jwt from "jsonwebtoken";
import { z } from "zod";

function AuthMiddleware(req,res,next){

    const bearerToken = req.headers.token;

    if(!bearerToken){
        return res.send(411).json({
            message : "User is not logged in"
        })
    }

    const token = bearerToken.split(" ")[1];

    const decode = jwt.verify(token, "SECRET_PASSWORD");
    
    if(!decode){
        return res.send(411).json({
            message : "token malformed"
        })
    }

    req.userId = decode.userId;
    next();

    
}

const zodUserSignUpSchema = z.object({
    username : z.string(),
    password : z.string().min(6),
    firstName : z.string(),
    lastName : z.string()
})

const zodUserSignInSchema = z.object({
    username : z.string(),
    password : z.string().min(6),
})

const zodAccountBalanceTransferSchema = z.object({

    payeeUsername : z.string(),
    balance : z.number()

})



export { AuthMiddleware, zodUserSignUpSchema, zodUserSignInSchema, zodAccountBalanceTransferSchema };