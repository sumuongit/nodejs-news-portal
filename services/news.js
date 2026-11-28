const newsDataLayer = require('../data/news');
const newsData = new newsDataLayer();

class NewsService {
    async create(news) {
        try {
            const result = await newsData.create(news);
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async read(id) {
        try {
            const result = await newsData.read(id);
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async readAll() {
        try {
            const result = await newsData.readAll();
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async update(id, newsToUpdate, options) {
        try {
            const result = await newsData.update(id, newsToUpdate, options);
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }

    async delete(id) {
        try {
            const result = await newsData.delete(id);
            return result; 
        } catch (err) {
            return { success: false, message: err.message };
        }
    }
}

module.exports = NewsService;