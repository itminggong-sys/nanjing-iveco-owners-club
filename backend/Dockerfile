# Use lightweight Node.js 18 image
FROM node:18-alpine

WORKDIR /app

# Copy package definition
COPY package.json package-lock.json* ./

# Install dependencies (including pg)
RUN npm install

# Copy backend source code
COPY . .

# Expose the port
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]
