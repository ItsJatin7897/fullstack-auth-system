# ---------- Build stage ----------
FROM node:25-alpine3.23 AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Vite build variables
ARG VITE_SERVER_URL
ENV VITE_SERVER_URL=$VITE_SERVER_URL

RUN npm run build

# ---------- Production stage ----------
FROM node:25-alpine3.23

WORKDIR /app

RUN npm install -g serve

COPY --from=build /app/dist ./dist

EXPOSE 4000

CMD ["serve", "-s", "dist", "-l", "4000"]