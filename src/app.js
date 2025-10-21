const express = require('express');
const bodyParser = require('body-parser');
const itemsRoutes = require('./routes/items');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/items', itemsRoutes);

module.exports = app;