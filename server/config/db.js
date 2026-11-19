const mongoose = require("mongoose");
console.log("DB_URL starts with:", (process.env.DB_URL || "EMPTY").slice(0, 14));

const connectWithDB = () => {
    mongoose.set("strictQuery", false);

    mongoose
        .connect(process.env.DB_URL)
        .then(() => {
            console.log("DB connected successfully");
        })
        .catch((err) => {
            console.log("DB connection failed");
            console.log(err);
            process.exit(1);
        });
};

module.exports = connectWithDB;