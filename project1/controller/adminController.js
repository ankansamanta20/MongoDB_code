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

exports.editPage = async (req, res) => {
    try {
        const pid = req.params.product_id;
        console.log("Id to update", pid);
        const product = await Product.fetchSingleProduct(pid);

        if (!product) {
            return res.status(404).send('Product not found')
        }
        console.log("product data to de edited", product);
        res.render("admin/EditProduct", {
            title: "Edit Product",
            data: product
        })
    } catch (error) {
        console.error("Error to fetch product", error.message);
        res.status(404).send("something went wrong")
    }
}

exports.posteditPage =async (req, res) => {
    try {
        // console.log("recieved data", req.body);
        const productId = req.body.product_id;
        // console.log("product id",req.body.product_id);
        const productData = {
            product_name: req.body.product_title,
            product_price: req.body.product_price,
            product_color: req.body.product_color,
            product_description: req.body.description
        };
        const product = await Product.editData(productId,productData);
         if (!product) {
            return res.status(404).send('Product not found')
        }
        console.log("Product Updated", product);
         res.redirect("/viewpage");
    } catch (error) {
        console.error("Error to fetch product", error.message);
        res.status(404).send("something went wrong")
    }
    
}
exports.deletePage=async (req,res)=>{
    try {
        const pid = req.params.product_id;
        console.log("Id to delete", pid);
        const product = await Product.deleteData(pid);

        if (!product) {
            return res.status(404).send('Product not found')
        }
        // console.log("product data to de edited", product);
        res.redirect('/viewpage');
        
    } catch (error) {
        console.error("Error to fetch product", error.message);
        res.status(404).send("something went wrong")
    }


    // let pid=req.params.product_id;
    // Product.deleteData(pid, (err, deletedProduct) => {
    //     if (err) {
    //         res.write("<p>Something went wrong</p>")
    //         res.end();
    //     }
    //     console.log("Product Deleted:", deletedProduct);
    //     res.redirect('/viewpage');
    // });
}


// module.exports={getAdmin,postAdmin,submitAdmin}