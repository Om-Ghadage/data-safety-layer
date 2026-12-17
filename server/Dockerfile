# ---------- BUILD STAGE ----------
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build


# ---------- PRODUCTION STAGE ----------
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY --from=builder /app/dist ./dist

# persistent data files
COPY wal.log ./wal.log
COPY snapshot.json ./snapshot.json
COPY checkpoint.json ./checkpoint.json
COPY apiKeys.json ./apiKeys.json

EXPOSE 3001

CMD ["node", "dist/index.js"]