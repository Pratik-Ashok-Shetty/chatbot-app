# Chatbot Application - Deployment Guide

## 🚀 Deploy to Render.com (Free Hosting)

### Prerequisites
- GitHub account
- Render.com account (free)

---

## Step 1: Push Your Code to GitHub

### 1.1 Initialize Git (if not already done)
```bash
git init
```

### 1.2 Add all files
```bash
git add .
```

### 1.3 Commit your changes
```bash
git commit -m "Prepare for deployment"
```

### 1.4 Create a new repository on GitHub
- Go to [GitHub](https://github.com)
- Click the "+" icon → "New repository"
- Name it: `chatbot-app` (or any name you prefer)
- **Do NOT** initialize with README
- Click "Create repository"

### 1.5 Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/chatbot-app.git
git branch -M main
git push -u origin main
```
*Replace `YOUR_USERNAME` with your actual GitHub username*

---

## Step 2: Deploy on Render.com

### 2.1 Sign Up / Log In
- Go to [Render.com](https://render.com)
- Sign up or log in (you can use your GitHub account)

### 2.2 Create a New Web Service
1. Click **"New +"** button
2. Select **"Web Service"**
3. Click **"Connect a repository"** (authorize GitHub if needed)
4. Find and select your `chatbot-app` repository

### 2.3 Configure the Service
Fill in the following details:

- **Name**: `chatbot-app` (or your preferred name)
- **Region**: Choose closest to you
- **Branch**: `main`
- **Root Directory**: Leave blank
- **Environment**: **Docker**
- **Plan**: **Free**

### 2.4 Advanced Settings (Optional)
- **Auto-Deploy**: Yes (recommended - deploys automatically on git push)

### 2.5 Deploy
- Click **"Create Web Service"**
- Wait for the build to complete (5-10 minutes for first deployment)
- Once deployed, you'll get a URL like: `https://chatbot-app-xxxx.onrender.com`

---

## Step 3: Access Your Application

Once deployment is complete:
- Click on the provided URL
- Your chatbot application is now live! 🎉

---

## 🔄 Making Updates

After making changes to your code:

```bash
git add .
git commit -m "Your update message"
git push
```

Render will automatically rebuild and redeploy your application!

---

## 📊 Important Notes

### Free Tier Limitations
- ✅ Free forever
- ⚠️ Spins down after 15 minutes of inactivity
- ⚠️ First request after inactivity may take 30-60 seconds (cold start)
- ✅ 750 hours/month of runtime

### Database Persistence
- Your SQLite database is stored in the `data/` directory
- On Render's free tier, the database will reset when the service restarts
- For persistent data, consider upgrading to a paid plan or using an external database

---

## 🐛 Troubleshooting

### Build Fails
- Check the build logs in Render dashboard
- Ensure all dependencies are in `package.json`
- Verify Dockerfile is correct

### Application Not Loading
- Check the application logs in Render dashboard
- Ensure the server is listening on `0.0.0.0` and using `process.env.PORT`

### Database Issues
- The database will be recreated on each deployment
- Consider using Render's PostgreSQL database for production

---

## 🎯 Alternative Deployment Options

### Railway.app
1. Go to [Railway.app](https://railway.app)
2. Click "Start a New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway auto-detects Dockerfile and deploys

### Fly.io
```bash
# Install flyctl
# Windows (PowerShell)
iwr https://fly.io/install.ps1 -useb | iex

# Deploy
fly launch
fly deploy
```

---

## 📝 Environment Variables (If Needed)

If you need to add environment variables:
1. Go to your Render dashboard
2. Select your service
3. Go to "Environment" tab
4. Add variables like:
   - `NODE_ENV=production`
   - Custom API keys, etc.

---

## ✅ Your Application is Production-Ready!

The following changes were made to ensure production compatibility:
- ✅ Port configuration using `process.env.PORT`
- ✅ Server listening on `0.0.0.0` for external access
- ✅ Database stored in organized `data/` directory
- ✅ Proper `.gitignore` and `.dockerignore` files
- ✅ Docker configuration optimized

---

## 🆘 Need Help?

- **Render Docs**: https://render.com/docs
- **GitHub Issues**: Create an issue in your repository
- **Community**: Render Community Forum

---

**Happy Deploying! 🚀**
