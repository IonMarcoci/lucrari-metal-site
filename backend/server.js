const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = 3000;

// Funcție pentru generare UUID
const uuidv4 = () => crypto.randomUUID();

// Bază de date în memorie pentru Docker (înlocuiește SQLite)
let contacts = [];
let oferte = [];
let newsletter = [];

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// API: Primesc mesaje din formular de contact
app.post('/api/contact', (req, res) => {
  const { nume, email, telefon, mesaj } = req.body;

  if (!nume || !email || !telefon || !mesaj) {
    return res.status(400).json({ error: 'Toate câmpurile sunt obligatorii' });
  }

  const id = uuidv4();
  const contact = { id, nume, email, telefon, mesaj, data_creare: new Date() };
  contacts.push(contact);

  console.log(`✉️ Mesaj nou de la ${nume} (${email})`);
  res.json({ 
    success: true, 
    message: 'Mesajul dvs a fost salvat cu succes! Te vom contacta curând.',
    id: id 
  });
});

// API: Cere ofertă
app.post('/api/oferta', (req, res) => {
  const { nume, email, telefon, tip_serviciu, descriere } = req.body;

  if (!nume || !email || !telefon || !tip_serviciu) {
    return res.status(400).json({ error: 'Câmpurile obligatorii lipsesc' });
  }

  const id = uuidv4();
  const oferta = { id, nume, email, telefon, tip_serviciu, descriere: descriere || '', data_creare: new Date() };
  oferte.push(oferta);

  console.log(`💼 Cerere de ofertă de la ${nume} pentru ${tip_serviciu}`);
  res.json({ 
    success: true, 
    message: 'Cererea de ofertă a fost primită! Vă răspundem în 24 de ore.',
    id: id 
  });
});

// API: Abonare newsletter
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email obligatoriu' });
  }

  const id = uuidv4();
  const abonat = { id, email, data_inscrierii: new Date() };
  newsletter.push(abonat);

  console.log(`📧 Abonament newsletter: ${email}`);
  res.json({ 
    success: true, 
    message: 'V-ați abonat la newsletter cu succes!'
  });
});

// API: Obțin toate contactele (ADMIN)
app.get('/api/admin/contacts', (req, res) => {
  res.json(contacts);
});

// API: Obțin toate ofertele (ADMIN)
app.get('/api/admin/oferte', (req, res) => {
  res.json(oferte);
});

// API: Status server
app.get('/api/status', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Backend rulează perfect! ✅' 
  });
});

// Pornesc serverul
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  🚀 Backend Server STARTED             ║
║  Adresa: http://localhost:${PORT}          ║
║  Frontend: http://localhost:${PORT}       ║
║  Status: ✅ Activ                      ║
╚════════════════════════════════════════╝
  `);
});

// Graciozitate la comandă de stop
process.on('SIGINT', () => {
  console.log('\n✅ Server oprit. La revedere! 👋');
  process.exit(0);
});
