const express=require('express');
const {getAdmin,postAdmin,submitAdmin, viewProduct ,editPage, posteditPage ,deletePage}=require('../controller/adminController')
const adminRouter=express.Router();

adminRouter.get('/admin', getAdmin)

adminRouter.post('/formData', postAdmin)

adminRouter.get('/details' , submitAdmin);

adminRouter.get('/viewpage' , viewProduct);

// adminRouter.get('/admin/product/:product_id', editPage);

// adminRouter.post('/formEditData', posteditPage)

// adminRouter.get('/admin/delete/:product_id', deletePage)


module.exports=adminRouter;