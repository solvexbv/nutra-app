# Nutrada App

## Deploy to Netlify (2 options)

### Option A: GitHub (recommended - enables auto-deploy on changes)

1. **Create a GitHub repo**
   - Go to github.com → New repository
   - Name it `nutrada-app` (or anything)
   - Keep it private if you want

2. **Upload these files**
   - Click "uploading an existing file"
   - Drag the entire `nutrada-app` folder contents
   - Commit

3. **Connect to Netlify**
   - Go to app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub → Select your repo
   - Build settings will auto-detect (leave defaults)
   - Click "Deploy"

4. **Add your domain**
   - Go to Site settings → Domain management
   - Add custom domain → Follow DNS instructions

---

### Option B: Direct deploy (faster, one-time)

1. **Install Node.js** (if not installed)
   - Download from nodejs.org

2. **Build locally**
   ```bash
   cd nutrada-app
   npm install
   npm run build
   ```

3. **Deploy to Netlify**
   - Go to app.netlify.com
   - Drag the `dist` folder to the deploy area
   - Done!

4. **Add your domain**
   - Site settings → Domain management → Add custom domain

---

## Local development

```bash
npm install
npm run dev
```

Opens at http://localhost:5173
