const express = require('express');
const server = express();
const dotenv = require('dotenv');
dotenv.config();

const homeRouter = require('./router/homeRouter.js')
const { mongoConnect } = require('./utils/database.js')

PORT = process.env.PORT || 2000;


server.use(express.urlencoded({ extended: true }));
server.use(express.json());

server.set('view engine', 'ejs');
server.set('views', 'view');


server.use(homeRouter);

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



