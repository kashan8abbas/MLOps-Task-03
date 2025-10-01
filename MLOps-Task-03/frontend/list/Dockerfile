FROM node:18-alpine

# Set npm cache directory to a writable location
ENV NPM_CONFIG_CACHE=/tmp/.npm

WORKDIR /app

COPY package*.json ./
RUN npm install --no-optional --no-audit --no-fund

COPY . .

EXPOSE 3001

CMD ["npm", "start"]
