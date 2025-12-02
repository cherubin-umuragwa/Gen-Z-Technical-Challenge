# Deployment Guide

## Production Build Instructions

### 1. Build the Project

```bash
npm run build
```

This will:
- Compile TypeScript to JavaScript
- Bundle all assets with Vite
- Optimize for production
- Output to `dist/` directory

### 2. Preview Production Build Locally

```bash
npm run preview
```

This starts a local server to preview the production build at `http://localhost:4173/`

### 3. Deploy to Hosting Platform

The `dist/` folder contains all static files ready for deployment.

#### Option A: Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow prompts to link project and deploy

#### Option B: Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   netlify deploy --prod
   ```

3. Point to `dist` directory when prompted

#### Option C: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

3. Update `vite.config.ts` with base path:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

#### Option D: Any Static Host

Simply upload the contents of the `dist/` folder to your hosting provider:
- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- DigitalOcean App Platform
- Cloudflare Pages

### 4. Environment Variables (if needed)

If you add environment variables in the future:

1. Create `.env` file:
   ```
   VITE_API_URL=https://api.example.com
   ```

2. Access in code:
   ```typescript
   const apiUrl = import.meta.env.VITE_API_URL;
   ```

3. Set environment variables in your hosting platform's dashboard

### 5. Performance Checklist

Before deploying, ensure:
- [x] Build completes without errors
- [x] All images are optimized
- [x] Lighthouse score is good (90+)
- [x] No console errors in production
- [x] All links work correctly
- [x] Forms submit properly
- [x] Mobile responsiveness tested

### 6. Post-Deployment Testing

After deployment:
1. Test on multiple devices (mobile, tablet, desktop)
2. Test in different browsers (Chrome, Firefox, Safari, Edge)
3. Verify all interactive features work
4. Check accessibility with screen reader
5. Run Lighthouse audit
6. Test form submission

### 7. Continuous Deployment (Optional)

Set up automatic deployments on git push:

**Vercel:**
- Connect GitHub repository in Vercel dashboard
- Auto-deploys on push to main branch

**Netlify:**
- Connect GitHub repository in Netlify dashboard
- Configure build settings:
  - Build command: `npm run build`
  - Publish directory: `dist`

**GitHub Actions:**
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Troubleshooting

### Build Fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`
- Check Node version: `node -v` (should be 18+)

### Blank Page After Deploy
- Check browser console for errors
- Verify base path in vite.config.ts
- Ensure all assets are loading correctly

### 404 on Routes
- Configure hosting for SPA (single-page app)
- Add `_redirects` file for Netlify: `/* /index.html 200`
- Add `vercel.json` for Vercel:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```

---

**Ready to deploy!** 🚀
