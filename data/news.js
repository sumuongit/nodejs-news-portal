const newsmodel = require('../models/news');

class newsData {
    async create(news) {
        try {
            const result = await news.save();
            return { success: true, data: result };
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async read(id) {
        try {
            const result = await newsmodel.findById(id);
            return { success: true, data: result };
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async readAll() {
        try {
            const result = await newsmodel.find().sort({ createdAt: 'desc' });
            return { success: true, data: result };
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async update(id, newsToUpdate, options) {
        try {
            const result = await newsmodel.findByIdAndUpdate(id, newsToUpdate, options);
            return { success: true, data: result };
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async delete(id) {
        try {
            const result = await newsmodel.findByIdAndDelete(id);
            return result;
        } catch (err) {
            return { success: false, message: err.message };
        }
    }
}

module.exports = newsData;