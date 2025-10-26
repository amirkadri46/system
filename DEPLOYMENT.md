# Deployment Guide

Your production build is ready in the `dist/` folder. Here are multiple ways to deploy it:

## Option 1: Vercel (Recommended - Free & Easy)

### Steps:
1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts:
   - Login with GitHub/GitLab/Email
   - Confirm project settings
   - Deploy!

Your app will be live at: `https://your-project.vercel.app`

**Advantages:**
- ✅ Free hosting
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Auto-deploy on git push
- ✅ Custom domains

---

## Option 2: Netlify (Free & Popular)

### Method A: Drag & Drop
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login
3. Drag the `dist` folder to the deploy area
4. Done! Your site is live

### Method B: CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Advantages:**
- ✅ Free hosting
- ✅ Instant deployment
- ✅ Form handling
- ✅ Serverless functions

---

## Option 3: GitHub Pages (Free)

### Steps:
1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/repository-name"
}
```

3. Deploy:
```bash
npm run deploy
```

**Advantages:**
- ✅ Free hosting
- ✅ Integrated with GitHub
- ✅ Version control

---

## Option 4: Local Server (Always Running)

### Using serve (Simple)
```bash
npm install -g serve
serve -s dist -p 3000
```

Keep terminal open or use PM2 for background:

```bash
npm install -g pm2
pm2 serve dist 3000 --name "tree-dashboard"
pm2 startup
pm2 save
```

**Access at:** `http://localhost:3000`

---

## Option 5: Render (Free Tier)

1. Go to [render.com](https://render.com)
2. Create new Static Site
3. Connect your GitHub repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

---

## Option 6: Firebase Hosting (Free)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select dist as public directory
firebase deploy
```

---

## Option 7: Surge (Quick & Free)

```bash
npm install -g surge
cd dist
surge
```

Your site will be live at: `https://random-name.surge.sh`

---

## Option 8: Railway (Free Tier)

1. Go to [railway.app](https://railway.app)
2. Create new project
3. Deploy from GitHub
4. Set build command: `npm run build`
5. Set start command: `npx serve dist`

---

## Recommended Setup for Production

### 1. Add Environment Variables (if needed)
Create `.env.production`:
```env
VITE_API_URL=your-api-url
```

### 2. Update vite.config.js for custom base path:
```javascript
export default {
  base: '/your-subdirectory/', // if deploying to subdirectory
  build: {
    outDir: 'dist',
    sourcemap: false, // disable for production
  }
}
```

### 3. Add deployment script to package.json:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "deploy:vercel": "vercel --prod",
    "deploy:netlify": "netlify deploy --prod --dir=dist",
    "deploy:surge": "npm run build && cd dist && surge"
  }
}
```

---

## Quick Deploy Commands

### Vercel (Fastest)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Surge
```bash
npm install -g surge
npm run build
cd dist
surge
```

---

## Custom Domain Setup

### Vercel
```bash
vercel domains add yourdomain.com
```

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records

### Cloudflare Pages
1. Connect GitHub repo
2. Build: `npm run build`
3. Output: `dist`
4. Add custom domain in settings

---

## Performance Tips

1. **Enable Gzip/Brotli** - Most platforms do this automatically
2. **Use CDN** - Vercel, Netlify, Cloudflare all have global CDN
3. **Cache Headers** - Configured automatically in most platforms
4. **HTTPS** - All modern platforms provide free SSL

---

## Monitoring & Analytics

Add to `index.html` before `</head>`:

### Google Analytics
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Plausible (Privacy-friendly)
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

---

## Troubleshooting

### Issue: Blank page after deployment
**Solution:** Check browser console, ensure base path is correct in vite.config.js

### Issue: 404 on refresh
**Solution:** Add redirect rules:

**Netlify** - Create `public/_redirects`:
```
/*    /index.html   200
```

**Vercel** - Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## My Recommendation

For your tree dashboard, I recommend **Vercel** because:
- ✅ Zero configuration
- ✅ Automatic deployments
- ✅ Perfect for React/Vite apps
- ✅ Free SSL & CDN
- ✅ Great performance
- ✅ Easy custom domains

**Deploy now:**
```bash
npm install -g vercel
vercel
```

That's it! Your app will be live in under 2 minutes! 🚀
