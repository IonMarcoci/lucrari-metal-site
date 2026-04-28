# Dockerfile pentru Lucrări din Metal
FROM node:18-alpine

# Setăm directorul de lucru
WORKDIR /app

# Copiem backend-ul
COPY backend/package*.json ./
RUN npm install

# Copiem restul backend-ului
COPY backend/ ./

# Copiem frontend-ul în folderul public
COPY frontend/ ./public/

# Expunem portul 3000
EXPOSE 3000

# Pornim serverul
CMD ["npm", "start"]
