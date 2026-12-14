// const Product=require('../model/product.js')


// exports.getUser=(req,res)=>{
//     Product.fetchData(product=>{
//         // console.log("Fetch Product",product);
//         res.render('user/userView',{
//             title:"Product Page",
//             data:product

//         })
//     })
// }

// exports.userViewProduct=(req,res)=>{
//     // console.log("ID of Product:",req.params.product_Id);
//     let pid=req.params.product_id;
//     Product.getProductByID(pid,(err, product)=>{
//         if(err){
//             // res.write("Product Not Found");
//             res.end();
//         }
//         // console.log("Single Product",product);
//         res.render("user/singleProduct",{
//             title:"Single Product",
//             data:product
//         })
//     })
    
// }