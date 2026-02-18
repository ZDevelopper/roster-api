# Image de base
FROM node:20-alpine

# Création du dossier de travail
WORKDIR /usr/src/app

# Copie des fichiers de dépendances
COPY package*.json ./

# Installation des dépendances
RUN npm install

# Copie du reste du code
COPY . .

# Build de l'application NestJS
RUN npm run build

# Exposition du port
EXPOSE 3000

# Lancement de l'app
CMD ["npm", "run", "start:dev"]