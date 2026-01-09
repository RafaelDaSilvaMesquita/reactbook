# Image Node compatible Vite
FROM node:20-alpine

# Dossier de travail
WORKDIR /app

# Copie des dépendances (cache Docker)
COPY package*.json ./

# Installation propre
RUN npm ci

# Copie du reste du projet
COPY . .

# Build Vite
RUN npm run build

# Port Vite
EXPOSE 5173

# Lancement serveur dev
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
