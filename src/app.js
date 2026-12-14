const express = require('express');
const routes = require('./routes');

const app = express();
app.use(express.json());

app.get('/api/health', (req, res)=> res.json({status: 'OK'}) );

app.use('/api', routes);

// TODO: 261214  elmaradt a központi app szintű hibakezelés, ez a pótlás: 
app.use((err, req, res, next) => {
    res.status(err.status || 500).json({ message: err.message, details: err.details });
});


module.exports = app;