const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = async() => {
    try {
        const connection = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`Baza de date este activa, ${connection.connection.host}`);
    } catch (e) {
        throw `Error: ${e}`;
    }
};

module.exports = connectDB;