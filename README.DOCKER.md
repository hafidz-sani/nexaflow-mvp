# Docker Deployment

## Build and Run Locally

```bash
# Build the image
docker build -t nexaflow-mvp .

# Run the container
docker run -p 3000:3000 nexaflow-mvp

# With environment variables
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e JWT_SECRET=your-secret-key \
  nexaflow-mvp
```

## Docker Compose

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - JWT_SECRET=${JWT_SECRET}
      - DB_PATH=/data/nexaflow.db
    volumes:
      - ./data:/data
    restart: unless-stopped
```

## Usage

```bash
docker-compose up -d
docker logs -f nexaflow-mvp
```
