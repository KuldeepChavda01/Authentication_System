const mongoose = require("mongoose");

const mongoURI = process.env.MONGO_URI;

const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("Connection success");
  } catch (error) {
    console.log("Internal Server Error", error.message);
    process.exit(1);
  }
};

module.exports = connectToMongo;
