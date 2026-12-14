const express=require('express');
const {getHome}=require('../controller/homeController')
const homeRouter=express.Router();

homeRouter.get('/', getHome)



module.exports=homeRouter;