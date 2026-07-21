const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.mongodb_URL);

        console.log("Mongoose connected successfully");
    } catch (err) {
        console.log("Not connected " + err.message);
        process.exit(1);
    }
};

module.exports = connectDB;