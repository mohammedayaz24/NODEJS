//app.js file is the main entry point of the application
//it is used to create the server and define the routes for the application

//REST API
//GET => to fetch data from the srerver
//POST =>to send data to the server
//PUT => to update data on the server where data already exists
//DELETE => to delete data from the server


const express = require('express');
const app = express();

const notes = [];

app.post('/notes', (req, res) => {
    console.log(req.body);
});

module.exports = app;




