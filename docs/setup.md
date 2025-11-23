# Setup & Installation Guide

## Prerequisites

Before installing Dashy, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v8 or higher) or **yarn**
- **Git** (for cloning the repository)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/dashy.git
cd dashy
```

### 2. Install Dependencies

```bash
npm install
```

Or if you prefer yarn:

```bash
yarn install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and configure:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:3001

# Environment
REACT_APP_ENV=development

# Database (Optional - for data import features)
MONGODB_URI=mongodb://localhost:27017/dashy
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=
MYSQL_DATABASE=dashy
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=
POSTGRES_DATABASE=dashy

# JWT Secret
JWT_SECRET=your-super-secret-key-change-this-in-production

# Session Configuration
SESSION_SECRET=another-secret-key-for-sessions
SESSION_TIMEOUT=3600000
```

### 4. Start Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

## Database Setup (Optional)

If you plan to use database import features:

### MongoDB

```bash
# Install MongoDB
# macOS
brew install mongodb-community

# Ubuntu
sudo apt-get install mongodb

# Start MongoDB
mongod

# Create database
mongo
> use dashy
> db.createCollection("users")
```

### MySQL/MariaDB

```bash
# Install MySQL
# macOS
brew install mysql

# Ubuntu
sudo apt-get install mysql-server

# Start MySQL
mysql.server start

# Create database
mysql -u root -p
CREATE DATABASE dashy;
CREATE USER 'dashy_user'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON dashy.* TO 'dashy_user'@'localhost';
FLUSH PRIVILEGES;
```

### PostgreSQL

```bash
# Install PostgreSQL
# macOS
brew install postgresql

# Ubuntu
sudo apt-get install postgresql

# Start PostgreSQL
pg_ctl start

# Create database
psql postgres
CREATE DATABASE dashy;
CREATE USER dashy_user WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE dashy TO dashy_user;
```

## Production Build

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

### Serve Production Build Locally

```bash
# Install serve globally
npm install -g serve

# Serve the build
serve -s build -p 3000
```

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Deploy to AWS S3 + CloudFront

```bash
# Build
npm run build

# Upload to S3
aws s3 sync build/ s3://your-bucket-name

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

RUN npm install -g serve

EXPOSE 3000

CMD ["serve", "-s", "build", "-p", "3000"]
```

Build and run:

```bash
# Build image
docker build -t dashy .

# Run container
docker run -p 3000:3000 dashy
```

## Testing Setup

### Run Tests

```bash
# Unit and integration tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### E2E Tests with Cypress

```bash
# Open Cypress Test Runner
npx cypress open

# Run headless
npx cypress run
```

### Test Fixtures

Place test data files in `cypress/fixtures/`:
- `sample-data.xlsx`
- `sample-data.csv`

## Development Tools

### VSCode Extensions

Recommended extensions:
- ESLint
- Prettier
- ES7+ React/Redux snippets
- Jest Runner
- GitLens

### Browser DevTools

Install React Developer Tools:
- [Chrome](https://chrome.google.com/webstore/detail/react-developer-tools)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

## Troubleshooting

### Common Issues

#### Port 3000 Already in Use

```bash
# Use different port
PORT=3001 npm start
```

#### Node Modules Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

#### Build Errors

```bash
# Clear build cache
rm -rf build
npm run build
```

### Canvas/Chart Rendering Issues

Ensure your browser supports HTML5 Canvas and SVG. Update to latest browser version.

### Database Connection Errors

Verify database is running and credentials are correct in `.env` file.

### Memory Issues

Increase Node memory limit:

```bash
NODE_OPTIONS=--max-old-space-size=4096 npm start
```

## Performance Optimization

### Development

```bash
# Disable source maps for faster builds
GENERATE_SOURCEMAP=false npm start
```

### Production

- Enable gzip compression
- Use CDN for static assets
- Enable browser caching
- Lazy load chart libraries

## Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Change SESSION_SECRET
- [ ] Use HTTPS in production
- [ ] Set secure cookie flags
- [ ] Enable CORS properly
- [ ] Validate all inputs
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets

## Next Steps

After successful installation:

1. Read the [User Guide](./user-guide.md)
2. Review [Component Documentation](./components/)
3. Check [Development Guide](./development.md)
4. Explore [API Documentation](./api/)

## Support

For issues or questions:
- Check [GitHub Issues](https://github.com/your-org/dashy/issues)
- Read [FAQs](./faq.md)
- Join our [Discord Community](https://discord.gg/dashy)
