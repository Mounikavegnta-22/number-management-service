const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;
const TIMEOUT_MS = 500;

app.get('/numbers', async (req, res) => {
  const urls = req.query.url;
  if (!urls) return res.status(400).json({ error: 'No URLs provided' });

  const urlList = Array.isArray(urls) ? urls : [urls];

  const fetchPromises = urlList.map(url =>
    axios.get(url, { timeout: TIMEOUT_MS }).then(
      response => response.data.numbers || [],
      () => []
    )
  );

  const timeoutPromise = new Promise(resolve => {
    setTimeout(() => resolve([]), TIMEOUT_MS);
  });

  try {
    const results = await Promise.race([
      Promise.all(fetchPromises),
      timeoutPromise,
    ]);

    const merged = [...new Set(results.flat())].sort((a, b) => a - b);
    res.json({ numbers: merged });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
