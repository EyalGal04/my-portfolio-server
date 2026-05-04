const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));

app.get('/about', (req, res) => {
  res.send('This is my portfolio server. I built it myself with Node.js and Express!');
});

app.get('/api/time', (req, res) => {
  res.json({
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString()
  });
});

app.get('/api/greeting', (req, res) => {
  const name = req.query.name || 'stranger';
  res.json({
    message: `Hello, ${name}!`
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
