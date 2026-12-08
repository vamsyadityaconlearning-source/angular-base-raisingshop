# syntax=docker/dockerfile:1
FROM node:12.22.12-alpine AS build 

WORKDIR /app

COPY package*.json ./
RUN npm ci
COPY . .

CMD ["npm", "start"]
EXPOSE 3000