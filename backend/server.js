const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/tasks', require('./routes/tasks'));

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
