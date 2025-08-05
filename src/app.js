const express = require('express');
const app = express();
const pool = require ('./config/db');
const transacoesRoutes = require('./routes/transacoesRoutes')

app.use(express.json());


app.use('/transacoes', transacoesRoutes);


module.exports = app;

