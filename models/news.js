//**********DEPENDENCIES**********//
const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
    title: {
        rquired: true,
        unique: true,
        type: String
    },
    subtitle: {        
        unique: true,
        type: String
    },
    content: {
        required: true,
        type: String
    },
    image: {
        rquired: true,       
        type: String
    },
    createdAt: {
        default: Date.now,
        type: Date
    }
});

module.exports = mongoose.model('News', newsSchema);