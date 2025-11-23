const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        mongoose.set('strictQuery', false);
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 5000,
        });
    } catch (err) {
        console.error('MongoDB connection failed:', err.message);
        throw err;   // IMPORTANT → otherwise app starts without DB
    }
};

module.exports = connectDb;
