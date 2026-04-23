const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    app: 'DX Custom App',
    status: 'healthy',
    message: 'Built with AI coding tool, deployed via Varity orchestration',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/items', (req, res) => {
  res.json({
    items: [
      { id: 1, name: 'Item One', price: 29.99 },
      { id: 2, name: 'Item Two', price: 49.99 },
      { id: 3, name: 'Item Three', price: 9.99 }
    ]
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
