# 🚀 Quick Deploy - 3 Steps

## Fastest Way to Deploy (2 minutes)

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (one command!)
vercel
```

Follow the prompts:
1. Login with GitHub/Email
2. Press Enter to accept defaults
3. Done! You'll get a live URL

**Your app is now live!** 🎉

---

### Option 2: Netlify Drop

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the `dist` folder
3. Done! Instant live URL

---

### Option 3: Local Server (Keep Running)

```bash
# Install serve globally
npm install -g serve

# Run server (keeps running)
serve -s dist -p 3000
```

**Access at:** http://localhost:3000

To keep it running in background:
```bash
# Install PM2
npm install -g pm2

# Start server
pm2 serve dist 3000 --name "tree-dashboard"

# Make it start on system boot
pm2 startup
pm2 save
```

Now your app runs forever, even after restart! ✅

---

## Already Built?

Your production files are in the `dist/` folder. Just deploy that folder to any hosting service!

---

## Need Help?

Check [DEPLOYMENT.md](DEPLOYMENT.md) for detailed guides on all deployment options.
