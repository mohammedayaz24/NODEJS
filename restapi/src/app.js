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

//middleware to parse the request body

app.use(express.json());

//Post request to add a new note to the notes array
app.post('/notes', (req, res) => {
    notes.push(req.body);
    res.status(201).json({ message: 'Note added successfully' });
});



//Get request to fetch all the notes from the notes array
app.get('/notes', (req, res) => {
    res.status(200).json({
        message:"Notes fetch successfully",
        notes: notes
    });
});



//Delete request to delete a note from the notes array
app.delete('/notes/:index', (req, res) => {
    const index = req.params.index;//to get the index of the note 
    delete notes[index];
    res.status(200).json({ message: 'Note deleted successfully' });
});

//Patch request to update a note in the notes array
app.patch('/notes/:index', (req, res) => {
    const index = req.params.index;
    const description = req.body.description;
    notes[index].description = description;

    res.status(200).json({ message: 'Note updated successfully' });
});

module.exports = app;




