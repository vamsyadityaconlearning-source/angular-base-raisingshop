# syntax=docker/dockerfile:1
FROM node:12.22.12-alpine AS build 

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
RUN npm run build -- --prod

FROM nginx:alpine
COPY --from=build /app/dist/frontend /usr/share/nginx/html
CMD ["nginx", "-g", "daemon off;"]
EXPOSE 80