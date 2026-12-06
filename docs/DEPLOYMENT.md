# Deployment Guide

This guide covers deploying the Trading Journal App to production environments.

## Prerequisites

- Docker and Docker Compose
- Domain name (for production)
- SSL certificate (Let's Encrypt recommended)
- Cloud database (MongoDB Atlas recommended)
- External services configured (Stripe, OpenAI, Cloudinary)

## Environment Setup

### Production Environment Variables

Create production environment files:

**Frontend (.env.production)**
```bash
VITE_API_URL=https://api.yourdomain.com/api
VITE_WS_URL=wss://api.yourdomain.com
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_live_stripe_key
VITE_CLOUDINARY_CLOUD_NAME=your_production_cloudinary
VITE_APP_ENV=production
```

**Backend (.env.production)**
```bash
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/trading_journal_prod
JWT_SECRET=your-super-secure-production-jwt-secret
CORS_ORIGIN=https://yourdomain.com
STRIPE_SECRET_KEY=sk_live_your_live_stripe_secret
OPENAI_API_KEY=your_production_openai_key
# ... other production variables
```

## Deployment Options

### Option 1: Docker Compose (Recommended for VPS)

1. **Clone repository on server**
   ```bash
   git clone <repository-url>
   cd trading-journal-app
   ```

2. **Set up environment files**
   ```bash
   cp frontend/env.example frontend/.env.production
   cp backend/env.example backend/.env.production
   # Edit files with production values
   ```

3. **Deploy with Docker Compose**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

### Option 2: Cloud Platform Deployment

#### Vercel (Frontend)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy frontend**
   ```bash
   cd frontend
   vercel --prod
   ```

3. **Set environment variables in Vercel dashboard**

#### Railway/Render (Backend)

1. **Connect repository to platform**
2. **Set environment variables**
3. **Deploy automatically on push**

#### Heroku (Full Stack)

1. **Install Heroku CLI**
   ```bash
   heroku create trading-journal-api
   heroku create trading-journal-app
   ```

2. **Set up buildpacks and deploy**

### Option 3: AWS/GCP/Azure

#### AWS Deployment

1. **Use AWS Elastic Beanstalk or ECS**
2. **Set up RDS for database**
3. **Configure CloudFront for CDN**
4. **Use Route 53 for DNS**

## Production Docker Configuration

**docker-compose.prod.yml**
```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
      target: production
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/ssl:/etc/nginx/ssl:ro
    environment:
      - NODE_ENV=production
    restart: unless-stopped

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
    env_file:
      - backend/.env.production
    restart: unless-stopped
    depends_on:
      - redis

  redis:
    image: redis:7.2-alpine
    command: redis-server --requirepass ${REDIS_PASSWORD}
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.prod.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/ssl:/etc/nginx/ssl:ro
    depends_on:
      - frontend
      - backend
    restart: unless-stopped
```

## SSL Certificate Setup

### Using Let's Encrypt

1. **Install Certbot**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   ```

2. **Generate certificate**
   ```bash
   sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com
   ```

3. **Auto-renewal setup**
   ```bash
   sudo crontab -e
   # Add: 0 12 * * * /usr/bin/certbot renew --quiet
   ```

## Database Setup

### MongoDB Atlas (Recommended)

1. **Create cluster at mongodb.com**
2. **Configure network access**
3. **Create database user**
4. **Get connection string**
5. **Update MONGODB_URI in backend env**

### Self-hosted MongoDB

```bash
# Install MongoDB
sudo apt update
sudo apt install -y mongodb-org

# Start and enable service
sudo systemctl start mongod
sudo systemctl enable mongod

# Create admin user
mongosh
use admin
db.createUser({
  user: "admin",
  pwd: "secure_password",
  roles: ["userAdminAnyDatabase", "dbAdminAnyDatabase", "readWriteAnyDatabase"]
})
```

## Monitoring and Logging

### Application Monitoring

1. **Set up PM2 for process management**
   ```bash
   npm install -g pm2
   pm2 start backend/src/server.js --name trading-journal-api
   pm2 startup
   pm2 save
   ```

2. **Configure logging**
   ```bash
   # Logs are automatically rotated
   pm2 logs trading-journal-api
   ```

### Health Checks

Set up monitoring endpoints:
- Backend: `https://api.yourdomain.com/health`
- Frontend: `https://yourdomain.com`

### Error Tracking

Integrate error tracking services:
- Sentry
- LogRocket
- Bugsnag

## Performance Optimization

### Frontend Optimization

1. **Enable compression in Nginx**
2. **Set up CDN (CloudFlare)**
3. **Optimize images**
4. **Enable caching headers**

### Backend Optimization

1. **Database indexing**
2. **Redis caching**
3. **Rate limiting**
4. **Connection pooling**

## Security Checklist

- [ ] HTTPS enabled with valid SSL certificate
- [ ] Environment variables secured
- [ ] Database access restricted
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Security headers configured
- [ ] Regular security updates
- [ ] Backup strategy implemented

## Backup Strategy

### Database Backup

```bash
# MongoDB backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="$MONGODB_URI" --out="/backups/mongodb_$DATE"
# Upload to cloud storage
aws s3 cp "/backups/mongodb_$DATE" s3://your-backup-bucket/
```

### File Backup

- User uploads
- Application logs
- Configuration files

## Maintenance

### Regular Tasks

1. **Update dependencies**
   ```bash
   npm audit
   npm update
   ```

2. **Monitor performance**
3. **Review logs**
4. **Database maintenance**
5. **Security updates**

### Scaling

#### Horizontal Scaling

- Load balancer setup
- Multiple backend instances
- Database clustering
- CDN configuration

#### Vertical Scaling

- Increase server resources
- Database optimization
- Caching improvements

## Troubleshooting

### Common Issues

1. **Database connection errors**
   - Check connection string
   - Verify network access
   - Check credentials

2. **SSL certificate issues**
   - Verify certificate validity
   - Check domain configuration
   - Review Nginx configuration

3. **Performance issues**
   - Monitor resource usage
   - Check database queries
   - Review caching strategy

### Useful Commands

```bash
# Check application status
docker-compose ps

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Restart services
docker-compose restart backend
docker-compose restart frontend

# Update and redeploy
git pull
docker-compose build
docker-compose up -d
```

## Rollback Strategy

1. **Keep previous Docker images**
2. **Database migration rollback**
3. **Quick deployment process**
4. **Monitoring alerts**

For more specific deployment scenarios, refer to your cloud provider's documentation.
