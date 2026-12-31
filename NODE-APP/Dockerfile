# Base image
FROM node:27.0.0-alpha.0.5.0-alpine3.25

# Change the working directory
WORKDIR /home/app

# Copying the source code
COPY package*.json .

# Run the app on Machine
RUN npm install

COPY index.js index.js
COPY Dockerfile Dockerfile

# Publish with docker run -p 8000:8000 my-app
EXPOSE 8000-8002

CMD [ "npm", "start" ]