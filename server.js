const express = require('express');
const app = express();
app.use(express.json());

// Stockage en mémoire
let tasks = [];
let nextId = 1;

// GET /tasks — Liste des tâches
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST /tasks — Ajout d'une tâche
app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Le titre de la tâche est requis.' });
  }

  const newTask = { id: nextId++, title: title.trim() };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`📝 API de tâches lancée sur http://localhost:${PORT}`);
});
