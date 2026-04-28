# Lucrări din Metal - Site & Backend

Structura profesională cu **Frontend** și **Backend** separat.

## 📁 Structura Proiectului

```
D:\site/
├── frontend/               # 🎨 Fișiere HTML, CSS, imagini
│   ├── index.html
│   ├── contact.html
│   ├── blog.html
│   ├── servicii.html
│   ├── poze.html
│   ├── despre.html
│   ├── faq.html
│   ├── admin.html          # 📊 Dashboard pentru admin
│   └── img/                # Imagini
│
├── backend/                # 🔧 Server Node.js + SQLite
│   ├── server.js           # Server Express
│   ├── package.json
│   ├── clients_data.db     # Bază de date SQLite (se crează automat)
│   └── node_modules/
│
└── README.md               # Acest fișier
```

## 🚀 Cum să Pornești Aplicația

### 1️⃣ **Pornește Backend-ul** (pe port 3000)

```bash
cd D:\site\backend
npm start
```

Ar trebui să vezi:
```
╔════════════════════════════════════════╗
║  🚀 Backend Server STARTED             ║
║  Adresa: http://localhost:3000          ║
║  Frontend: http://localhost:3000       ║
║  Status: ✅ Activ                      ║
╚════════════════════════════════════════╝
```

### 2️⃣ **Deschide Site-ul în Browser**

- **Site Public:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3000/admin.html

## 📊 API Endpoints

### 📧 Contact Form
**POST** `http://localhost:3000/api/contact`

Payload:
```json
{
  "nume": "Ioan Popescu",
  "email": "ioan@example.com",
  "telefon": "+373 123 456",
  "mesaj": "Mă interesează un gard metalic..."
}
```

Response:
```json
{
  "success": true,
  "message": "Mesajul dvs a fost salvat cu succes!",
  "id": "uuid-here"
}
```

### 💼 Cerere Ofertă
**POST** `http://localhost:3000/api/oferta`

Payload:
```json
{
  "nume": "Ana Mihai",
  "email": "ana@example.com",
  "telefon": "+373 789 123",
  "tip_serviciu": "Gard metalic",
  "descriere": "Vreau gard cu lamele orizontale"
}
```

### 📧 Newsletter
**POST** `http://localhost:3000/api/newsletter`

Payload:
```json
{
  "email": "client@example.com"
}
```

### 👁️ Admin - Vezi Contactele
**GET** `http://localhost:3000/api/admin/contacts`

Răspuns: Array cu toate contactele

### 👁️ Admin - Vezi Ofertele
**GET** `http://localhost:3000/api/admin/oferte`

Răspuns: Array cu toate ofertele

### ✅ Status Server
**GET** `http://localhost:3000/api/status`

Răspuns:
```json
{
  "status": "ok",
  "message": "Backend rulează perfect! ✅"
}
```

## 💾 Baza de Date

Datele sunt stocate în **SQLite** (`clients_data.db`):

- **Tabel `contacts`** - Mesaje din formular
- **Tabel `oferte`** - Cereri de ofertă
- **Tabel `newsletter`** - Email-uri abonate

Fișierul se crează automat la prima pornire.

## 🔧 Configurare

### Schimbă Portul Backend

Deschide `backend/server.js` și modifică:

```javascript
const PORT = 3000;  // ← Schimbă aici
```

Apoi actualizează și URL-urile în frontend-ul HTML.

### Adaug CORS pentru alt domeniu

```javascript
app.use(cors({
  origin: 'https://domain-tau.com'
}));
```

## 📝 Note

- ✅ Backend folosește **Express.js**
- ✅ Bază de date: **SQLite3** (fără server separat)
- ✅ Frontend: **HTML/CSS/JS pur** (fără framework)
- ✅ CORS activat pentru requeste cross-origin
- ✅ Auto-increment IDs cu **UUID**

## 🛑 Stop Backend

Apasă **Ctrl + C** în terminal

## 🐛 Troubleshooting

### "Cannot find module 'express'"
```bash
cd D:\site\backend
npm install
```

### "CORS error"
Asigură-te că backend rulează pe `localhost:3000`

### "Baza de date locked"
Închide backend-ul și restartează

## ✨ Bonus Features

- ✅ Dashboard admin elegant cu stats
- ✅ Email validation
- ✅ Unique newsletter subscribers
- ✅ Timestamps pe fiecare înregistrare
- ✅ Error handling complet
- ✅ Responsive design

---

**Creat de:** GitHub Copilot  
**Data:** 27 Aprilie 2026

