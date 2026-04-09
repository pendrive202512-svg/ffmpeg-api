# Use official Node.js LTS image
FROM node:22-bullseye

# Create app directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install Node dependencies
RUN npm install

# Install FFmpeg
RUN apt-get update && apt-get install -y ffmpeg

# Copy app source code
COPY . .

# Expose port
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]