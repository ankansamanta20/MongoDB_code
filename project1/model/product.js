const mongodb = require('mongodb');
const { ObjectId } = require('mongodb')
const { getDb } = require('../utils/database.js')

module.exports = class Product {
    constructor(pid, pname, pprice, pcolor, pdescription) {
        this.id = pid;
        this.product_name = pname;
        this.product_price = pprice;
        this.product_color = pcolor;
        this.product_description = pdescription;
    }
    async saveProduct() {
        try {
            const db = getDb();
            const result = await db.collection('productdata').insertOne(this);
            // console.log("Inserted data is", result);
            return result;

        }
        catch (err) {
            console.log("Error to insert data", err, err.message);
            throw err;
        }
    }
    static async fetchData() {
        try {
            const db = getDb();
            const product = await db.collection('productdata').find().toArray();
            return product
        } catch (err) {
            console.log("Error to insert data", err, err.message);
            throw err;
        }
    }
    static async fetchSingleProduct(id) {
        try {
            const db = getDb();
            // console.log("Recieved id by product",id,typeof(id));
            const product = await db.collection('productdata').findOne({ _id: new ObjectId(id) });
            // console.log("Single product", product);
            return product;
        } catch (err) {
            console.error("Error to fetch single product", err.message)
            throw err;
        }
    }
    static async editData(id, updatedData) {
        try {
            const db = getDb();
            const result = await db.collection('productdata').updateOne({ id: id }, { $set: updatedData });
            // console.log("Resut after update", result);

            if (result.matchedCount === 0) {
                console.log("Product not found");
                return false;
            }
            console.log("Product updated successfully");

            const updatedProduct = await db.collection('productdata').findOne({ id: id })
            return updatedProduct
        } catch (err) {
            console.error("Error updating product", err.message);
            throw err;
        }
    }
    static async deleteData(id) {
        try {
            const db = getDb();
            const deleted = await db.collection('productdata').deleteOne({ _id: new ObjectId(id) });
            // console.log("Resut after update",deleted);
            if (deleted.matchedCount === 0) {
                console.log("Product not found");
                return false;
            }
            console.log("Product deleted successfully");
            return deleted;

        } catch (err) {
            console.error("Error updating product", err.message);
            throw err;
        }

    }
    static async searchProduct(searchData) {
        try {
            const db = getDb();

            const result = await db.collection('productdata').find({
                $or: [
                    { product_name: { $regex: searchData, $options: 'i' } },
                    { product_color: { $regex: searchData, $options: 'i' } },
                    { product_description: { $regex: searchData, $options: 'i' } },
                ]
            }).toArray();
            return result;
        } catch (err) {
            console.error("Error to search product", err.message);
            throw err;

        }
    }
}