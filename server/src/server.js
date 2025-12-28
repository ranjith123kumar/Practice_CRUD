const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const studentRoute = require('./routes.js/student');
app.use("/api/students",studentRoute);

const mongo_db = process.env.MONGO_DB;
mongoose.connect(mongo_db);

const port = process.env.PORT;
app.listen(port,()=>{
    console.log(`Server running on ${port}`);
});
