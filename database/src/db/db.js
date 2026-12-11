const mongoose = require('mongoose');

async function connectDB() {
    //used to connect to the database using mongoose
    await mongoose.connect("mongodb+srv://mohammedayaz2411_db_user:BUr_KR4keTH!zbv@backend-learn.zvbgv4w.mongodb.net/halley");
    console.log("Database connected successfully");
}

module.exports = connectDB;