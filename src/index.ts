import express from 'express';
import { listDir, readFile, writeFile } from './fs-server';

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/api', (req, res) => {
  res.send('Hello World from API!');
});

app.get('/files', async (req, res) => {
  try {
    const dirPath = req.query.path as string || '.';
    const files = await listDir(dirPath);
    res.json(files);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/files/read', async (req, res) => {
  try {
    const filePath = req.query.path as string;
    if (!filePath) {
      return res.status(400).json({ error: 'File path is required' });
    }
    const content = await readFile(filePath);
    res.send(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/files/write', async (req, res) => {
    try {
        const { path, content } = req.body;
        if (!path || content === undefined) {
            return res.status(400).json({ error: 'Path and content are required' });
        }
        const result = await writeFile(path, content);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
