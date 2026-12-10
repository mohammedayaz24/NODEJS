const express = require('express');

const app = express();//to create server instance


app.get('/', (req, res) => {
    res.send('Hello World');
});


app.get('/about', (req, res)=>{
    res.send('About Page');
})


app.listen(3000);//used to start server
