const mongodb = require('mongodb');
const { objectId } = require('mongodb')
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
            console.log("Inserted data is", result);
            return result;

        }
        catch (err) {
            console.log("Error to insert data", err, err.message);
            throw err;
        }
    }
    static async fetchData(){
        try{
            const db = getDb();
            const product = await db.collection('productdata').find().toArray();
            return product
        } catch(err){
            console.log("Error to insert data", err, err.message);
            throw err;        }
    }
}