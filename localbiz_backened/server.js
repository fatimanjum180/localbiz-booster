const express = require('express');
const app = express();
const mongoose = require('./db');
const bodyParser = require('body-parser');
const cors = require('cors');

app.use(bodyParser.json());

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

const formData = require('./route/formRoutes');
app.use('/api/form', formData);

app.listen(5000, () => {
  console.log("Server is Listening on Port 5000");
});
