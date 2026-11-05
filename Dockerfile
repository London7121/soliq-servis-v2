# ---------- Build ----------
FROM node:24.4.0-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./

# npm ci: aynan package-lock.json dagi versiyalar o'rnatiladi (build takrorlanuvchan bo'ladi)
RUN npm ci

COPY . .

# Production'da API manzili (kerak bo'lsa build-arg orqali o'zgartiriladi)
ARG VITE_API_URL=https://soliq-servis.uz/api/v1
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# ---------- Serve ----------
FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /app/dist

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
