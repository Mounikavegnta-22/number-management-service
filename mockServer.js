const express = require('express');
const app = express();
const PORT = 4000;

app.get('/primes', (req, res) => {
  res.json({ numbers: [2, 3, 5, 7, 11] });
});

app.get('/fibo', (req, res) => {
  res.json({ numbers: [1, 1, 2, 3, 5, 8, 13] });
});

app.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
});
