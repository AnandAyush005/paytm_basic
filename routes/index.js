import { AuthMiddleware } from "../middlware.js";
import express from "express";
import { signIn, signUp, updateUser, getAll } from "./user.js";
import { viewBalance, transferBalance, addBalance } from "./account.js"

const router = express.Router();


router.post('/user/signup', signUp);
router.post('/user/signin', signIn);
router.get("/user/bulk", getAll);

router.use(AuthMiddleware);
router.put('/user', updateUser);

router.get('/account/balance', viewBalance);
router.post('/account/transfer', transferBalance);
router.post('/account/addBalance', addBalance);

export default router;
