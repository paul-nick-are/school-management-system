const mongoose = require("mongoose");

const connectDB = () => {
  console.log("URI:", process.env.MONGO_URI);

  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("database connected successfully"))
    .catch((err) => {
      console.error("database not connected");
      console.error(err.message);
    });
};

module.exports = connectDB;

