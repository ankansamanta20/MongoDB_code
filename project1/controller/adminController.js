const crypto = require('crypto');
const Product = require('../model/product.js')
exports.getAdmin = (req, res) => {
    res.render('admin/addProduct', {
        title: "Product Page",

    })
}

exports.postAdmin = async (req, res) => {
    try {
        // console.log("Collected data is",req.body);
        const productId = crypto.randomUUID();
        const productTitle = req.body.product_title;
        const productPrice = req.body.product_price;
        const productColor = req.body.product_color;
        const productDescription = req.body.description;
        const productData = new Product(productId, productTitle, productPrice, productColor, productDescription);
        const result = await productData.saveProduct()
        console.log("Product stored successfully");
        res.redirect('/details')

    } catch (error) {
        console.log("Error to create product");
        res.status(500).send('unable to load form')

    }

}
exports.submitAdmin = (req, res) => {
    // res.write("<h1>Data Saved Successfully</h1>")
    // res.end();
    res.render('admin/success.ejs', {
        title: "Success!!!"
    })
}
exports.viewProduct = async (req, res) => {
    try {
        const product = await Product.fetchData()
        // console.log("Fetch Product",product);

        res.render('admin/viewProduct', {
            title: "Admin Display",
            data: product

        })
    } catch (error) {
        console.log("Error to create product");
        res.status(500).send('unable to load form')
    }
}

// exports.editPage=(req,res)=>{
//     let pid=req.params.product_id;
//     Product.getProductByID(pid,(err, product)=>{
//         if(err){
//             res.write("Product Not Found");
//             res.end();
//         }
//         // console.log("Single Product",product);
//         res.render("admin/EditProduct",{
//             title:"Edit Product",
//             data:product
//         })
//     })
// }

// exports.posteditPage=(req,res)=>{
//     console.log("recieved data",req.body);
//     const productId = req.body.product_id;
//     const productData = {
//         product_name: req.body.product_title,
//         product_price: req.body.product_price,
//         product_color: req.body.product_color,
//         product_description: req.body.description
//     };
//     Product.editData(productId, productData, (err, updatedProduct)=>{
//         if(err){
//             res.write("<p>Something went wrong</p>")
//             res.end();
//         }
//         console.log("Product Updated",updatedProduct);
//         res.redirect('/viewpage')
//     });
// }
// exports.deletePage=(req,res)=>{
//     let pid=req.params.product_id;
//     Product.deleteData(pid, (err, deletedProduct) => {
//         if (err) {
//             res.write("<p>Something went wrong</p>")
//             res.end();
//         }
//         console.log("Product Deleted:", deletedProduct);
//         res.redirect('/viewpage');
//     });
// }


// module.exports={getAdmin,postAdmin,submitAdmin}