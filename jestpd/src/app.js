const express = require('express');
const validationRules = require('./middlewares/validation.middleware')



const app = express();
app.use(express.json());

app.get("/",(req, res) => {
    res.status(200).json({message:"Hello, World!"});
})


app.post("/register",validationRules.registerUserValidationResults,(req,res)=>{
    const {username, email, password} = req.body;

    res.status(201).json({message : "User registerd successfuly",user:{
        username,email
    }})
})


module.exports = app;