const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World');
});

function classifyValue(value) {
  if (!Number.isFinite(value)) {
    return 'invalid';
  }
  if (value <= 10) {
    return 'none';
  }
  if (value <= 25) {
    return 'low';
  }
  if (value <= 50) {
    return 'medium';
  }
  return 'high';
}

app.get('/classify/:value', (req, res) => {
  res.json({ classification: classifyValue(Number(req.params.value)) });
});

const server = app.listen(port);

module.exports = { app, server };
