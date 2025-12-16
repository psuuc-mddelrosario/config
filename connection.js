const mongoose = require('mongoose')

const connectDB = async()=>{
    await mongoose.connect('mongodb://localhost:27017/exam');
    console.log('mongoDb connected!')
}

module.exports = connectDB;