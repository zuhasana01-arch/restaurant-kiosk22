# Hosting Setup Guide - Restaurant Kiosk

Step-by-step instructions to get your Restaurant Kiosk live on the internet.

## 🚀 Fastest Path: Vercel (Recommended)

**Time to Deploy: 5 minutes**

### Step 1: Create GitHub Repository

```bash
# Go to https://github.com/new
# Create a new repository named "restaurant-kiosk"
# Do NOT initialize with README (we already have one)

# Back in your terminal:
cd /home/ubuntu/kiosk_app

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/restaurant-kiosk.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. **Go to https://vercel.com/new**
2. **Click "Import Git Repository"**
3. **Select your GitHub repository** (`restaurant-kiosk`)
4. **Click "Import"**
5. **Vercel will auto-detect settings:**
   - Framework: Vite
   - Build Command: `pnpm build`
   - Output Directory: `dist`
6. **Click "Deploy"**

✅ **Your site is now live!** Vercel gives you a URL like:
```
https://restaurant-kiosk-abc123.vercel.app
```

### Step 3: Add Custom Domain (Optional)

1. **In Vercel Dashboard:**
   - Go to your project → Settings → Domains
   - Enter your domain (e.g., `restaurant-kiosk.com`)

2. **Update DNS Records:**
   - Go to your domain registrar (GoDaddy, Namecheap, etc.)
   - Add CNAME record pointing to Vercel
   - Vercel shows exact instructions

3. **Wait for DNS Propagation** (up to 48 hours)

---

## 📦 Alternative: Netlify

**Time to Deploy: 5 minutes**

### Step 1: Create GitHub Repository
(Same as Vercel Step 1)

### Step 2: Deploy to Netlify

1. **Go to https://app.netlify.com**
2. **Click "New site from Git"**
3. **Select GitHub**
4. **Choose your repository**
5. **Configure Build Settings:**
   - Build command: `pnpm build`
   - Publish directory: `dist`
6. **Click "Deploy site"**

✅ **Your site is live!** Netlify gives you a URL like:
```
https://restaurant-kiosk-abc123.netlify.app
```

### Step 3: Add Custom Domain
1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS at your registrar

---

## 🌐 Custom Domain Setup

### What You Need
- A domain name (buy from GoDaddy, Namecheap, Google Domains, etc.)
- Access to domain registrar's DNS settings

### For Vercel

1. **In Vercel Dashboard:**
   ```
   Project → Settings → Domains → Add Domain
   ```

2. **Vercel shows DNS records to add:**
   - Usually just a CNAME record
   - Example: `restaurant-kiosk.com CNAME cname.vercel-dns.com`

3. **Add to Your Registrar:**
   - Log into GoDaddy/Namecheap/etc.
   - Find DNS or Domain Settings
   - Add the CNAME record
   - Save changes

4. **Wait for Propagation:**
   - Can take 5 minutes to 48 hours
   - Check status: https://www.whatsmydns.net

### For Netlify

1. **In Netlify Dashboard:**
   ```
   Site settings → Domain management → Add custom domain
   ```

2. **Netlify shows nameservers to add:**
   - Example:
     ```
     dns1.p01.nsone.net
     dns2.p01.nsone.net
     dns3.p01.nsone.net
     dns4.p01.nsone.net
     ```

3. **Add to Your Registrar:**
   - Replace all nameservers with Netlify's
   - Save changes

4. **Wait for Propagation** (up to 48 hours)

---

## 🔒 SSL/HTTPS Certificate

**Good news:** Both Vercel and Netlify provide free SSL certificates automatically!

Your site will be:
- ✅ HTTPS enabled
- ✅ SSL certificate auto-renewed
- ✅ Secure by default

---

## 📊 After Deployment

### Verify Everything Works

1. **Visit your live URL**
2. **Test all features:**
   - [ ] Start screen loads
   - [ ] Mode selection works
   - [ ] Menu displays correctly
   - [ ] Customization works
   - [ ] Order summary shows items
   - [ ] Payment flow works
   - [ ] Confirmation screen displays
   - [ ] Auto-reset works

3. **Check on Mobile:**
   - [ ] Responsive layout works
   - [ ] Touch targets are large enough
   - [ ] No layout issues

4. **Test Accessibility:**
   - [ ] Accessibility Mode works
   - [ ] Large text displays
   - [ ] High contrast visible
   - [ ] Keyboard navigation works

### Monitor Performance

**Vercel Analytics:**
- Automatic performance monitoring
- Real User Monitoring (RUM)
- Core Web Vitals tracking
- View in: Project → Analytics

**Netlify Analytics:**
- Built-in visitor tracking
- Bandwidth monitoring
- View in: Site settings → Analytics

---

## 🔄 Continuous Deployment

After initial setup, deployment is automatic!

### How It Works

1. **You push code to GitHub:**
   ```bash
   git add .
   git commit -m "Update menu items"
   git push origin main
   ```

2. **Vercel/Netlify automatically:**
   - Detects the push
   - Builds your site
   - Deploys to production
   - Shows build status

3. **Your changes are live** (usually within 2-5 minutes)

### View Deployment Status

**Vercel:**
- Project → Deployments
- See all builds and their status

**Netlify:**
- Site → Deploys
- See all builds and their status

---

## 🛠️ Environment Variables

If you add environment variables later:

### Vercel

1. Go to: Project → Settings → Environment Variables
2. Add variable name and value
3. Click "Save"
4. Trigger new deployment (push to main)

### Netlify

1. Go to: Site settings → Build & deploy → Environment
2. Click "Edit variables"
3. Add variable name and value
4. Click "Save"
5. Trigger new deployment (push to main)

---

## 🚨 Troubleshooting

### Site shows "Build Failed"

**Check build logs:**
- Vercel: Project → Deployments → Click failed build → View logs
- Netlify: Deploys → Click failed build → View logs

**Common issues:**
- Missing dependencies: Run `pnpm install` locally
- TypeScript errors: Run `pnpm tsc --noEmit`
- Wrong build command: Check `vercel.json` or `netlify.toml`

### Site shows blank page

**Causes:**
- JavaScript error: Check browser console (F12)
- Wrong base path: Check `vite.config.ts`
- CSS not loading: Check network tab (F12)

**Fix:**
```bash
# Rebuild locally to verify
pnpm build
pnpm preview

# Push fix to GitHub
git add .
git commit -m "Fix build issue"
git push origin main
```

### Domain not working

**Check:**
1. DNS propagation: https://www.whatsmydns.net
2. Domain registrar settings
3. Vercel/Netlify domain configuration
4. Wait up to 48 hours for full propagation

---

## 📈 Next Steps

### Analytics & Monitoring

1. **Add Google Analytics:**
   - Create account at https://analytics.google.com
   - Get tracking ID
   - Add to `index.html`

2. **Monitor Performance:**
   - Use Vercel/Netlify built-in analytics
   - Check Core Web Vitals
   - Monitor error rates

### Backup & Version Control

```bash
# Keep git history clean
git log --oneline

# Tag releases
git tag -a v1.0.0 -m "Production release"
git push origin v1.0.0
```

### Updates & Maintenance

```bash
# Update dependencies
pnpm update

# Check for security issues
pnpm audit

# Commit and push
git add .
git commit -m "Update dependencies"
git push origin main
```

---

## 💡 Pro Tips

1. **Preview Before Deploying**
   ```bash
   pnpm build
   pnpm preview
   ```

2. **Use Preview Deployments**
   - Create a pull request
   - Vercel/Netlify creates preview URL
   - Test changes before merging

3. **Monitor Uptime**
   - Use free services like UptimeRobot
   - Get alerts if site goes down

4. **Backup Your Code**
   - GitHub is your backup
   - Keep local copy
   - Consider additional backups

---

## 🎯 Checklist

- [ ] Domain purchased
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel/Netlify project created
- [ ] Site deployed and live
- [ ] Custom domain configured
- [ ] All features tested
- [ ] Mobile responsiveness verified
- [ ] Analytics set up
- [ ] Team members have access

---

## 📞 Support

**Vercel Support:**
- Docs: https://vercel.com/docs
- Help: https://vercel.com/support
- Community: https://github.com/vercel/vercel/discussions

**Netlify Support:**
- Docs: https://docs.netlify.com
- Help: https://netlify.com/support
- Community: https://community.netlify.com

---

**Congratulations!** Your Restaurant Kiosk is now live on the internet! 🎉
