const express = require('express');
const server = express();
const path=require('path')
const dotenv = require('dotenv');
dotenv.config();

const homeRouter=require('./router/homeRouter.js')
const adminRouter=require('./router/adminRouter.js')
const userRouter=require('./router/userRouter.js')
const { mongoConnect } = require('./utils/database.js')

PORT = process.env.PORT || 2000;


server.use(express.urlencoded({ extended: true }));
server.use(express.json());

server.set('view engine', 'ejs');
server.set('views', 'view');


server.use(express.static(path.join(__dirname,'public')))
server.use(homeRouter);
server.use(adminRouter);
server.use(userRouter);

server.use((req,res)=>{
    res.status(404).render('pageNotFound',{
        title:'404'
    })
})
const StartServer = async () => {
    try {
        await mongoConnect();
        server.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        })
    } catch (err) {
        console.log("Unable to start server", err.message);
        process.exit(1);
    }
}
StartServer();



