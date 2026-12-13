const mongoose = require('mongoose');

async function connectDB() {
    //used to connect to the database using mongoose
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connected successfully");
}

module.exports = connectDB;