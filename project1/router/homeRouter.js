const express = require('express');
const {homePage}=require('../controller/homeController.js')
const homeRouter=express.Router();

homeRouter.get('/',homePage)




module.exports=homeRouter;