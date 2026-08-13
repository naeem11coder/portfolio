# Personal Portfolio — Muhaiminul Islam

Modern, responsive personal portfolio website built for **Muhaiminul Islam** (Petroleum & Mining Engineering Graduate, CUET).

Built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React Icons**.

---

## 📁 Local Folder Location
```
C:\Users\M.I. Naeem\.gemini\antigravity\scratch\muhaiminul-portfolio
```

---

## 📤 1. How to Upload to GitHub

Open your terminal or command prompt inside the project folder:

```bash
cd "C:\Users\M.I. Naeem\.gemini\antigravity\scratch\muhaiminul-portfolio"

# Initialize Git repository
git init

# Add all project files
git add .

# Create initial commit
git commit -m "Initial commit: Muhaiminul Islam Portfolio"

# Link your remote GitHub repository (replace with your repo URL)
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

# Push to GitHub
git push -u origin main
```

---

## 🔥 2. How to Deploy to Firebase Hosting

To deploy your portfolio live on Firebase Hosting:

### Step A: Install Firebase Tools (if not already installed)
```bash
npx -y firebase-tools@latest login
```

### Step B: Build Production Static Files
```bash
npm run build
```

### Step C: Initialize Firebase Project
```bash
npx -y firebase-tools@latest init hosting
```
- Select your Firebase Project (or create a new one).
- What do you want to use as your public directory? Type `dist`.
- Configure as a single-page app? Type `y`.
- Set up automatic builds and deploys with GitHub? Type `y` (optional).

### Step D: Deploy Live!
```bash
npx -y firebase-tools@latest deploy --only hosting
```

Your portfolio will now be deployed live on `https://<YOUR_PROJECT_ID>.web.app`!

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build production bundle
npm run build
```
