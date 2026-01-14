# ==============================
# Stage 1: Build React app
# ==============================
FROM node:22-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build


# Expose port 80
EXPOSE 3000

# Start nginx
CMD ["npm", "start"]