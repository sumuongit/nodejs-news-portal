const express = require('express');
const app = express();
const path = require('path');
const fs = require("fs");
const mongoose = require('mongoose');
const userRoute = require('./routes/user');
const newsRoute = require('./routes/news');
const cors = require('cors');

app.disable('x-powered-by');
require('dotenv').config();
const port = process.env.PORT || 5000;
const mongoDbString = process.env.DATABASE_CONN;
const ssrOgpUrl = process.env.SSR_OGP_URL;

const corsOptions = {
    origin: "*",   
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Access-Control-Allow-Credentials",
    ],
};

const newsServiceLayer = require('./services/news');
const newsService = new newsServiceLayer();

// Static resources are being served as they are
app.use(express.static(path.join(__dirname, 'client/build')));
app.use(express.static(path.join(__dirname, 'client/public')));

app.use('/client/public/img/news', express.static('client/public/img/news'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cors(corsOptions));
app.use('/api', userRoute);
app.use('/api', newsRoute);

app.use('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.sendFile(__dirname + '/public/robots.txt');
});

app.get(['/', '/newsroom.html', '/signin', '/create', '/read-all', '/update'], (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
});

const replaceMetaTags = (html, news, ssrOgpUrl) => {
    const regex = /(<([^>]+)>)/ig;
    return html
        .replace('__META_OG_TITLE__', news.data.title)
        .replace('__META_OG_DESCRIPTION__', news.data.content.replace(regex, '').slice(0, 150))
        .replace('__META_OG_IMAGE__', `${ssrOgpUrl}/client/public/img/news/${news.data.image}`)
        .replace('__META_OG_URL__', `${ssrOgpUrl}/read/${news.data.id}`);
};

app.get('/read/:id', async (req, res) => {
    const news = await newsService.read(req.params.id);
    const indexFilePath = path.resolve(__dirname, 'client', 'build', 'index.html');
    let htmlContent = fs.readFileSync(indexFilePath, 'utf8');
    htmlContent = replaceMetaTags(htmlContent, news, ssrOgpUrl);
    res.send(htmlContent);
});

mongoose.connect(mongoDbString);
const database = mongoose.connection;

database.on('error', (error) => {
    console.error('Database connection error:', error);
});

database.once('connected', () => {
    console.log('Database Connected');
})

app.listen(port, (error) => {
    if (error) {
        return console.log('Error during app startup', error);
    }
    console.log(`Server is running on port ${port}`);
})