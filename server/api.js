import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Arquivo JSON para armazenar dados (em vez de banco de dados)
const dataFile = path.join(__dirname, 'data.json');

// Inicializar arquivo de dados
const initializeDataFile = () => {
  if (!fs.existsSync(dataFile)) {
    const initialData = {
      users: [],
      posts: [],
      comments: [],
      likes: []
    };
    fs.writeFileSync(dataFile, JSON.stringify(initialData, null, 2));
  }
};

// Ler dados do arquivo
const readData = () => {
  try {
    return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  } catch {
    return { users: [], posts: [], comments: [], likes: [] };
  }
};

// Escrever dados no arquivo
const writeData = (data) => {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
};

// =============== POSTS ===============
// GET todos os posts
app.get('/api/posts', (req, res) => {
  const data = readData();
  res.json(data.posts);
});

// GET posts por zona
app.get('/api/posts/:zone', (req, res) => {
  const data = readData();
  const zonePosts = data.posts.filter(p => p.zone === req.params.zone);
  res.json(zonePosts);
});

// POST novo post
app.post('/api/posts', (req, res) => {
  const data = readData();
  const newPost = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString(),
    likes: 0,
    comments: []
  };
  data.posts.push(newPost);
  writeData(data);
  res.json(newPost);
});

// PUT aprovar/rejeitar post
app.put('/api/posts/:id/status', (req, res) => {
  const data = readData();
  const post = data.posts.find(p => p.id === req.params.id);
  if (post) {
    post.status = req.body.status;
    writeData(data);
    res.json(post);
  } else {
    res.status(404).json({ error: 'Post não encontrado' });
  }
});

// DELETE post
app.delete('/api/posts/:id', (req, res) => {
  const data = readData();
  data.posts = data.posts.filter(p => p.id !== req.params.id);
  writeData(data);
  res.json({ success: true });
});

// =============== COMENTÁRIOS ===============
// POST novo comentário
app.post('/api/posts/:postId/comments', (req, res) => {
  const data = readData();
  const post = data.posts.find(p => p.id === req.params.postId);
  if (post) {
    const newComment = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString(),
      likes: 0
    };
    if (!post.comments) post.comments = [];
    post.comments.push(newComment);
    writeData(data);
    res.json(newComment);
  } else {
    res.status(404).json({ error: 'Post não encontrado' });
  }
});

// DELETE comentário
app.delete('/api/posts/:postId/comments/:commentId', (req, res) => {
  const data = readData();
  const post = data.posts.find(p => p.id === req.params.postId);
  if (post) {
    post.comments = post.comments.filter(c => c.id !== req.params.commentId);
    writeData(data);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Post não encontrado' });
  }
});

// =============== LIKES ===============
// PUT toggle like em post
app.put('/api/posts/:id/like', (req, res) => {
  const data = readData();
  const post = data.posts.find(p => p.id === req.params.id);
  if (post) {
    post.liked = !post.liked;
    post.likes = post.liked ? post.likes + 1 : post.likes - 1;
    writeData(data);
    res.json(post);
  } else {
    res.status(404).json({ error: 'Post não encontrado' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Inicializar e iniciar servidor
initializeDataFile();
app.listen(PORT, () => {
  console.log(`✅ API rodando em http://localhost:${PORT}`);
  console.log(`📁 Dados armazenados em: ${dataFile}`);
});
