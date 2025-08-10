// server.js (Node.js backend)
const express = require('express');
const xlsx = require('xlsx');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static('public'));

const workbook = xlsx.readFile('new.xlsx');
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const jsonData = xlsx.utils.sheet_to_json(sheet);

app.get('/api/data', (req, res) => {
  res.json(jsonData);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});