const app = require('./src/app');
const connectDB = require('./src/db/db');
require('dotenv').config();


connectDB();//to connect to the database




app.listen(3000, () => {
    console.log('Server is running on port 3000');
});