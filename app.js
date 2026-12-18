'use strict';

const express = require('express');
const path = require('node:path');
const app = express();

app.disable('x-powered-by');
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use('/assets', express.static(path.join(__dirname, 'public')));

app.get('/', (_req, res) => res.render('index'));
app.get('/toDo', (_req, res) => res.render('toDo'));

if (require.main === module) {
  app.listen(process.env.PORT || 3000);
}

module.exports = app;
