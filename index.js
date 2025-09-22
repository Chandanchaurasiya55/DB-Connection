const express = require('express');
const app = express();
const connectDB = require('./db');
const users = require('./Routes/users');


const port = 3000;

app.use(express.json());

// Connect to the database
connectDB();

app.use('/api', users);

app.get('/', (req, res) => {
  res.send('Hello World! from home route');
});



app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});