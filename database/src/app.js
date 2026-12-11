const express = require('express');
const noteModel = require('./models/note.model');//to import the note model to be used in the routes


const app = express();//to create an instance of express
app.use(express.json());//to parse the request body as json-middleware


//post
app.post('/notes', async (req, res) => {
    const data = req.body;
    await noteModel.create({
        title: data.title,
        description: data.description
    });
    res.status(201).json({ message: 'Note added successfully' });
});


//GET

app.get('/notes', async (req, res) => {
    const notes = await noteModel.find()  //find returns an array

    //find() returns array of object
    //findOne() returns a single object

    res.status(200).json({
        message:"Notes fetched successfully",
        notes : notes
    })
});

//Delete request to delete a note from the notes array
app.delete('/notes/:id',async (req, res) => {
    const id = req.params.id

    await noteModel.findOneAndDelete({
        _id:id
    })

    res.status(200).json({
        message:"Note deleted successfully"
    })
});

//patch request to update a note 
app.patch('/notes/:id', async (req, res) => {
    const id = req.params.id;
    const description = req.body.description;

    await noteModel.findOneAndUpdate(
        { _id: id },
        { description: description }
    );

    res.status(200).json({
        message: "Note updated successfully"
    });
});



module.exports = app;//to export the app instance to be used in other files