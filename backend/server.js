import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Emulate __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Serve static files (CSS, JS, images, audio)
const staticPath = path.join(__dirname, '../frontend/'); // Correct
app.use(express.static(staticPath));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(staticPath, 'main.html')); // Correct
});

app.get('/summary', (req, res) => {
  res.sendFile(path.join(staticPath, 'summary.html')); // Correct
});

app.get('/timer', (req, res) => {
  res.sendFile(path.join(staticPath, 'timer.html')); // Correct
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
