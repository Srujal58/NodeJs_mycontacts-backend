const express = require('express');
const { connect } = require('mongoose');
const connectDB = require('./config/dbconnection');
const dotenv = require('dotenv').config();

connectDB();
const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use(require('./middleware/errorhandler'));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 

