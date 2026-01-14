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


# ==============================
# Stage 2: Nginx production
# ==============================
FROM nginx:alpine  

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy custom nginx config (SPA support)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build output
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

