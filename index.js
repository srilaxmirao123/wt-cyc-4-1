const express = require('express');   // Step 1: import express
const app = express();               // Step 2: create server

const router = require('./router');  // Step 3: import router file

// Step 4: connect router to /api
app.use('/api', router);

// Step 5: start server
app.listen(3000, () => {
    console.log('Server started on port 3000');
});
