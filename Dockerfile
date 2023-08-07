# Build stage
FROM node:18 AS build-deps

WORKDIR /app

COPY . /app
RUN rm -rf node_modules

RUN npm install

EXPOSE 8080

CMD ["npm", "start"]
