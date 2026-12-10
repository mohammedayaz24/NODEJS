//server.js is used to start the server and listen to the request from the client

const app = require('./src/app');

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});