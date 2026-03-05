const express = require('express');
const app = express();
const PORT = 3000;

// Middleware pour servir les fichiers CSS
app.use(express.static('public'));

// Middleware personnalisé pour vérifier les heures de travail
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = dimanche, 6 = samedi
  const hour = now.getHours();

  if (day === 0 || day === 6 || hour < 9 || hour >= 17) {
    return res.send('<h1>Désolé, nous ne sommes disponibles que du lundi au vendredi, de 9h à 17h.</h1>');
  }
  next();
});

// Routes
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

app.get('/services', (req, res) => {
  res.sendFile(__dirname + '/views/services.html');
});

app.get('/contact', (req, res) => {
  res.sendFile(__dirname + '/views/contact.html');
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});