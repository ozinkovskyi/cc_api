FROM node:18

WORKDIR /app

COPY . /app
RUN rm -rf node_modules

RUN npm install

EXPOSE 8080

CMD ["npm", "start"]
