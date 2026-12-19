const Product = require('../model/product.js')


exports.getUser = async (req, res) => {
    try {
        const product = await Product.fetchData()
        // console.log("Fetch Product",product);

        res.render('user/userView', {
            title: "User Display",
            data: product

        })
    } catch (error) {
        console.log("Error to create product");
        res.status(500).send('unable to load form')
    }
}

exports.userViewProduct = async (req, res) => {
    try {
        const pid = req.params.product_id;
        // console.log("Id to update", pid);
        const product = await Product.fetchSingleProduct(pid);

        if (!product) {
            return res.status(404).send('Product not found')
        }
        // console.log("product data to de edited", product);
        res.render("user/singleProduct", {
            title: "Single Product",
            data: product
        })
    } catch (error) {
        console.error("Error to fetch product", error.message);
        res.status(404).send("something went wrong")
    }

}

// console.log("ID of Product:",req.params.product_Id);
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
exports.postUserSearch = async (req, res) => {
    try {
        const getValue = req.body.q;
        // console.log("typeof collected data", typeof (getValue));
        const product = await Product.searchProduct(getValue);
        // console.log("Searched product", product);
        res.render('user/userView', {   
            title: 'Search Results',
            data: product                 
        });

    } catch (error) {
        console.error("Error to search product", error.message);
        res.status(404).send("something went wrong")
    }
}