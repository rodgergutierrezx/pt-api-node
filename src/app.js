const express = require('express');
const checkStatus = require('./controllers/checStatus.controller');
const tweetsEstract = require('./controllers/tweetsEstract.controller');

const { checkVM } = require("./controllers/healthCheck.controller");

const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/v1/tweets/extract', tweetsEstract.run);
app.get('/api/check-status', checkStatus.run);
app.get("/api/vm-status", checkVM);




module.exports = app;