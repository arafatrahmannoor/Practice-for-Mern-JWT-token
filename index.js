const express = require('express');
const app =  express();
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();


app.use(cors());

const apiRouter = require('./router/api');
app.use('/api', apiRouter);



app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
