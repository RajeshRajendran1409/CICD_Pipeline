const express = require('express');
const cat = require('cat-me');

// const app = express();

app.get('/welcome',(req, res) => {
    res.status(404).json({
        message : "Welcome to the SuperTest"
    });
    // res.status(404).send("Welcome to the SuperTest");
});

app.get('/hello',(req, res) => {
    res.status(200).json({
        message : "Hello to the SuperTest"
    });
});

module.exports = app;