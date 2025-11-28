# Chatbot Website

A full-stack chatbot application with user authentication, built with Node.js, Express, and SQLite.

## 🚀 Quick Start

### Local Development
```bash
npm install
npm start
```
Visit [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deploy to Production (FREE)

**Want to host your app online for free?** See **[DEPLOYMENT.md](DEPLOYMENT.md)** for complete instructions!

### Quick Deploy Steps:
1. Push your code to GitHub
2. Sign up at [Render.com](https://render.com) (free)
3. Connect your GitHub repository
4. Deploy with one click!

Your app will be live at: `https://your-app-name.onrender.com` 🎉

---

## 🐳 Docker Instructions

### Prerequisites
- Ensure **Docker Desktop** is installed and running.

### Option 1: Quick Start (Windows Script)
Double-click the `build_and_run.bat` file, or run:
```powershell
.\build_and_run.bat
```

### Option 2: Manual Commands

#### 1. Build the Image
```bash
docker build -t chatbot-app .
```

#### 2. Run the Container
```bash
docker run -p 3000:3000 --name chatbot-container chatbot-app
```

#### 3. Access the App
Open your browser: [http://localhost:3000](http://localhost:3000)

#### 4. Stop the Container
```bash
docker stop chatbot-container
docker rm chatbot-container
```

### Data Persistence
To keep your database between restarts:
```bash
docker run -p 3000:3000 -v "%cd%/data:/usr/src/app/data" --name chatbot-container chatbot-app
```

---

## 📁 Project Structure

```
├── server.js          # Express server & API endpoints
├── database.js        # SQLite database configuration
├── index.html         # Main chatbot interface
├── login.html         # User login page
├── register.html      # User registration page
├── script.js          # Frontend chat logic
├── auth.js            # Frontend authentication
├── style.css          # Styling
├── Dockerfile         # Docker configuration
└── data/              # Database storage (auto-created)
```

---

## 🔧 Features

- ✅ Real-time chatbot interface
- ✅ User authentication (register/login)
- ✅ SQLite database for user management
- ✅ Password hashing with bcrypt
- ✅ Responsive design
- ✅ Docker support
- ✅ Production-ready deployment

---

## 📖 Documentation

- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete deployment guide for Render.com, Railway, and Fly.io
- **Dockerfile** - Container configuration
- **render.yaml** - Render.com configuration

---

## 🆘 Need Help?

- Check [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions
- Review the troubleshooting section in the deployment guide
- Ensure all dependencies are installed: `npm install`

---

**Made with ❤️ | Ready for Production Deployment**

