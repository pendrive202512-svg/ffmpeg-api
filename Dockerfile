# Use Node 22 LTS
FROM node:22-bullseye

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and install Node deps
COPY package*.json ./
RUN npm install

# Install FFmpeg
RUN apt-get update && apt-get install -y ffmpeg

# Copy source code
COPY . .

# Expose port (Render uses PORT env)
EXPOSE 3000

# Start server
CMD ["node", "server.js"]