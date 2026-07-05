const Location = require("./models/Location");
const User = require("./models/User");
const Review = require("./models/Review");
const locatiiSeed = require("./data/locations");

const connectDB = require("./config/db");

connectDB();

const cleanDB = async() => {
    await User.deleteMany();
    await Review.deleteMany();
    await Location.deleteMany();
    console.log("Baza de date a fost curatata");
};

const importData = async() => {
    try {
        await cleanDB();
        await Location.insertMany(locatiiSeed);
        console.log("Baza de date a fost populata cu locatii turistice");
        process.exit();
    } catch (e) {
        console.log(`Eroare la import: ${e}`);
    }
};

const destroyData = async() => {
    await cleanDB();
    process.exit();
};

if (process.argv[2] == "-d") destroyData();
else importData();