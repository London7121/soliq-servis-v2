FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./

# npm ci: aynan package-lock.json dagi versiyalar o'rnatiladi (build takrorlanuvchan bo'ladi)
RUN npm ci --legacy-peer-deps

COPY . .

RUN npm run build

FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/nginx.conf

COPY --from=build /app/dist/soliq-service/browser /app/dist

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
