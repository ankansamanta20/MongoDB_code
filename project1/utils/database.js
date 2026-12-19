const { MongoClient } = require('mongodb');

let dbURL=process.env.MONGO_URL;
// console.log("Database url",dbURL);

let _db;
let _client;

const mongoConnect=async ()=>{
    try{
        if(!dbURL){
            console.log("MongoDB URl is missing from environment variables");
            return; //if (!dbURL) block stops it early.
            
        }
        _client = new MongoClient(dbURL);
        // console.log("The client",_client);
        
        await _client.connect();
        console.log('database connected Successfully');

        _db = _client.db('NewDataBase')
        return _db;
    }catch(err){
        console.log("MongoDb Connection error",err.message);
        return err
    }
}

const getDb=()=>{
    if(!_db){
        console.log("Database not connected yet");
        
    }
    return _db;
}
module.exports={mongoConnect,getDb}