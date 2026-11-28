const newsmodel = require('../models/news');
const newsServiceLayer = require('../services/news');
const fs = require('fs').promises;

const newsService = new newsServiceLayer();

exports.create = async function (req, res) {
    req.body.image = req.file.filename;
    const news = new newsmodel(req.body);

    if (!news.title) {
        res.status(400).json({ message: "Title must not be empty" });
        return;
    }

    if (!news.content) {
        res.status(400).json({ message: "Content must not be empty" });
        return;
    }

    if (!news.image) {
        res.status(400).json({ message: "Image must not be empty" });
        return;
    }

    try {
        const newsToCreate = await newsService.create(news);
        res.status(200).json(newsToCreate);
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.read = async function (req, res) {
    try {
        const newsToRead = await newsService.read(req.params.id);
        res.status(200).json(newsToRead);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.readAll = async function (req, res) {
    try {
        const newsToReadAll = await newsService.readAll();
        res.status(200).json(newsToReadAll);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
};

exports.update = async function (req, res) {
    try {
        if (req.file) {            
            const image = req.file.filename;
            req.body.image = image;
        }
        const newsToUpdate = req.body;
        const options = { new: true };
        const news = await newsService.update(req.params.id, newsToUpdate, options);
        res.status(200).json(news);
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
};

exports.delete = async function (req, res) {
    try {
        const newsToDelete = await newsService.delete(req.params.id);
        if (newsToDelete.image) {
            const imagePath = `client/public/img/news/${newsToDelete.image}`;
            await fs.unlink(imagePath, (err) => {
                if (err) throw err;
            });
        }
        res.status(200).json({
            success: true,
            message: `The new - ${newsToDelete.title} has been deleted!`
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
};