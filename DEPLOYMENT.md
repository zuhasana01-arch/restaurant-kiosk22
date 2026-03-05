# Deployment Guide - Restaurant Kiosk

Complete guide for deploying the Restaurant Kiosk to production.

## Quick Start (Vercel - Recommended)

### Step 1: Prepare Repository
```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit: Restaurant Kiosk"

# Push to GitHub, GitLab, or Bitbucket
git remote add origin <your-repo-url>
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to https://vercel.com/new
2. Select "Import Git Repository"
3. Choose your repository
4. Vercel will auto-detect Vite configuration
5. Click "Deploy"

**That's it!** Your site is now live.

### Step 3: Custom Domain (Optional)
1. In Vercel dashboard, go to Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Wait for DNS propagation (up to 48 hours)

---

## Detailed Deployment Options

### Option 1: Vercel (Recommended)

**Pros:**
- Zero-config deployment
- Automatic SSL/HTTPS
- Global CDN
- Free tier available
- Preview deployments
- Environment variables support

**Setup:**
```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy from command line
vercel
```

**Configuration:** Already included in `vercel.json`

---

### Option 2: Netlify

**Pros:**
- Simple deployment
- Automatic builds
- Free tier with good limits
- Form handling
- Serverless functions

**Setup:**

1. **Via CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

2. **Via Web Interface:**
   - Go to https://app.netlify.com
   - Click "New site from Git"
   - Select repository
   - Build command: `pnpm build`
   - Publish directory: `dist`
   - Deploy

**Create `netlify.toml`:**
```toml
[build]
  command = "pnpm build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 3: GitHub Pages

**Pros:**
- Free
- Integrated with GitHub
- No separate account needed

**Setup:**

1. **Update `vite.config.ts`:**
```typescript
export default defineConfig({
  base: '/restaurant-kiosk/', // or '/' if using custom domain
  // ... rest of config
})
```

2. **Create GitHub Actions workflow** (`.github/workflows/deploy.yml`):
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

3. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages
   - Save

---

### Option 4: Docker + Self-Hosted

**Pros:**
- Full control
- Can run anywhere
- Scalable

**Create `Dockerfile`:**
```dockerfile
# Build stage
FROM node:18-alpine as builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Build and run:**
```bash
# Build image
docker build -t restaurant-kiosk .

# Run container
docker run -p 3000:3000 restaurant-kiosk

# Or use Docker Compose
docker-compose up
```

**Create `docker-compose.yml`:**
```yaml
version: '3.8'
services:
  kiosk:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

---

### Option 5: AWS S3 + CloudFront

**Pros:**
- Highly scalable
- Global distribution
- Pay-as-you-go pricing

**Setup:**

1. **Build the project:**
```bash
pnpm build
```

2. **Create S3 bucket:**
   - Go to AWS S3 console
   - Create new bucket (e.g., `restaurant-kiosk.com`)
   - Enable static website hosting
   - Upload `dist/` contents

3. **Configure CloudFront:**
   - Create distribution
   - Point to S3 bucket
   - Set default root object to `index.html`
   - Create error response for 404 → `/index.html`

4. **Configure domain:**
   - Point domain DNS to CloudFront distribution

---

### Option 6: Traditional Hosting (cPanel, Shared Hosting)

**Setup:**

1. **Build locally:**
```bash
pnpm build
```

2. **Upload via FTP/SFTP:**
   - Connect to hosting via FTP
   - Upload contents of `dist/` folder to `public_html/`

3. **Configure .htaccess** (for Apache):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

4. **For Nginx:**
```nginx
server {
  listen 80;
  server_name example.com;
  
  root /var/www/restaurant-kiosk;
  index index.html;
  
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

---

## Environment Variables

### Available Variables

```bash
# Application title (optional)
VITE_APP_TITLE=Restaurant Kiosk

# Add more as needed
VITE_API_URL=https://api.example.com
VITE_ENVIRONMENT=production
```

### Setting Variables

**Vercel:**
1. Go to Settings → Environment Variables
2. Add variables
3. Redeploy

**Netlify:**
1. Go to Site settings → Build & deploy → Environment
2. Add variables
3. Trigger redeploy

**GitHub Actions:**
Add to workflow file:
```yaml
env:
  VITE_APP_TITLE: Restaurant Kiosk
```

---

## SSL/HTTPS

All recommended platforms provide automatic SSL:
- **Vercel**: Automatic
- **Netlify**: Automatic
- **GitHub Pages**: Automatic
- **AWS CloudFront**: Automatic
- **Self-hosted**: Use Let's Encrypt with Certbot

---

## Performance Optimization

### Pre-Deployment Checklist

- [ ] Run `pnpm build` successfully
- [ ] Check bundle size: `pnpm build` output
- [ ] Test production build locally: `pnpm preview`
- [ ] Verify all pages load correctly
- [ ] Test on mobile devices
- [ ] Check accessibility with screen reader
- [ ] Verify payment flow works
- [ ] Test error scenarios

### Monitoring

**Vercel Analytics:**
- Automatic performance monitoring
- Real User Monitoring (RUM)
- Web Vitals tracking

**Netlify Analytics:**
- Built-in analytics
- Visitor tracking
- Bandwidth monitoring

**Google Analytics (Optional):**
Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## Maintenance

### Regular Tasks

1. **Update Dependencies**
```bash
pnpm update
pnpm audit
```

2. **Monitor Performance**
   - Check Vercel/Netlify analytics
   - Monitor error rates
   - Track Core Web Vitals

3. **Backup**
   - Keep git repository backed up
   - Archive production builds

4. **Security**
   - Keep dependencies updated
   - Monitor for vulnerabilities
   - Review access logs

---

## Troubleshooting

### Blank Page After Deployment

**Cause:** Incorrect base path

**Solution:**
```typescript
// vite.config.ts
export default defineConfig({
  base: '/', // or '/restaurant-kiosk/' if in subdirectory
})
```

### 404 Errors on Refresh

**Cause:** SPA routing not configured

**Solution:** Ensure server redirects all routes to `index.html`
- Vercel: Configured in `vercel.json`
- Netlify: Add `netlify.toml` with redirects
- GitHub Pages: Use `gh-pages` branch
- Self-hosted: Configure web server

### Styling Issues

**Cause:** CSS not loading

**Solution:**
- Check base path in `vite.config.ts`
- Verify CSS files in `dist/assets/`
- Clear browser cache

### Performance Issues

**Solution:**
- Enable gzip compression
- Use CDN
- Optimize images
- Enable caching headers

---

## Rollback

### Vercel
1. Go to Deployments
2. Click on previous deployment
3. Click "Promote to Production"

### Netlify
1. Go to Deploys
2. Click on previous deploy
3. Click "Publish deploy"

### Git-based
```bash
git revert <commit-hash>
git push origin main
```

---

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev

---

**Last Updated**: 2026  
**Status**: Production Ready
