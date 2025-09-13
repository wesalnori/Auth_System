const express = require('express')
const app = express()
const cors = require('cors')
const mongoose = require('mongoose')
const router = require('./router/router')
const port = 5000

mongoose.connect('mongodb://localhost/AuthSystem', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("MongoDB Connected 👍");
}).catch((err) => {
    console.log("MongoDB Connected err 👎");
});

// Middlewares
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use(router);

// Server
app.listen(port, () => console.log(`🚀 app listening on port ${port}!`));