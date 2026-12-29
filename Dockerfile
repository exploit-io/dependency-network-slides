# Stage 1: Build the React + Vite presentation
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies first for optimal layer caching
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund

# Copy application source and build static bundle
COPY index.html tsconfig.json vite.config.ts metadata.json ./
COPY src ./src
RUN npm run build

# Stage 2: Serve static presentation via lightweight Nginx
FROM nginx:1.27-alpine AS production

# Remove default nginx config and add SPA-ready config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled static slides from builder
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
