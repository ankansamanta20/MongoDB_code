const express=require('express');
const {getUser,userViewProduct,postUserSearch}=require('../controller/userController')
const userRouter=express.Router();


userRouter.get('/user', getUser);

userRouter.get('/user/product/:product_id',userViewProduct);

userRouter.post('/user/search', postUserSearch);




module.exports=userRouter;
