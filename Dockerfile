# Imagen base ligera con Node.js 22 (LTS)
FROM node:22-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Primero solo las dependencias (aprovecha la caché de capas)
COPY package*.json ./
RUN npm ci --omit=dev

# Después el resto del código (dueño: usuario node, para que pueda leerlo)
COPY --chown=node:node . .

# La API lee PORT; Azure enviará el tráfico al 3000
ENV PORT=3000
EXPOSE 3000

# No correr como root
USER node

CMD ["node", "index.js"]
