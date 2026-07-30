# InsightBoard — BI Dashboard

A responsive, interactive Business Intelligence dashboard built with vanilla HTML, CSS, and JavaScript. No build tools or frameworks required.

## Features

- KPI cards — Revenue, Orders, Customers, Avg. Order Value
- Interactive charts — Revenue trend (line), Orders (bar), Category breakdown (donut), Customers vs Returns (grouped bar)
- Revenue by region cards
- Filterable & searchable transactions table with pagination and column sorting
- Filters — Category, Region, Date range (month picker)
- Fully responsive — works on desktop, tablet, and mobile
- Dark theme

## Project Structure

```
├── index.html          # Main page
├── css/
│   └── style.css       # All styles
├── js/
│   └── dashboard.js    # Charts, filters, table logic
└── data/
    └── sample-data.js  # Mock dataset
```

## Local Preview

Just open `index.html` in any browser — no server needed.

---

## Deploy to GitHub Pages (step-by-step)

### 1. Create a GitHub account
Go to https://github.com and sign up if you don't have an account.

### 2. Create a new repository
- Click the **+** button → **New repository**
- Name it: `bi-dashboard` (or anything you like)
- Set visibility to **Public**
- Do NOT initialize with README (you already have one)
- Click **Create repository**

### 3. Install Git
Download from https://git-scm.com/downloads and install it.

### 4. Push your project

Open a terminal (Command Prompt or PowerShell) in this project folder and run:

```bash
git init
git add .
git commit -m "Initial dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bi-dashboard.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### 5. Enable GitHub Pages
- Go to your repository on GitHub
- Click **Settings** → **Pages** (left sidebar)
- Under **Source**, select **Deploy from a branch**
- Branch: `main`, folder: `/ (root)`
- Click **Save**

### 6. Your live URL
After ~1 minute your dashboard will be live at:

```
https://YOUR_USERNAME.github.io/bi-dashboard/
```

That's it — share the link with anyone!

---

## Customizing the Data

Edit `data/sample-data.js` to replace sample data with your own numbers. The charts and table update automatically from that file.

---

## Detailed GitHub Deployment Guide

### PART 1 — Set up Git on your computer

#### Step 1: Check if Git is already installed
Open **PowerShell** (press `Win + R`, type `powershell`, hit Enter) and run:
```
git --version
```
If you see something like `git version 2.x.x`, skip to Part 2.  
If you get an error, continue to Step 2.

#### Step 2: Download and install Git
1. Go to https://git-scm.com/download/win
2. Click the download link for **64-bit Git for Windows**
3. Run the installer (`.exe` file)
4. On every screen, just click **Next** — the defaults are fine
5. At "Choosing the default editor", select **Notepad** if you're unsure
6. At "Adjusting PATH environment", keep **"Git from the command line and also from 3rd-party software"** selected
7. Click **Install**, then **Finish**
8. Close and reopen PowerShell, then run `git --version` to confirm it worked

#### Step 3: Configure Git with your name and email (one-time setup)
In PowerShell, run these two commands (replace with your own name and email):
```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```
These are just labels attached to your commits — they don't need to match anything exactly.

---

### PART 2 — Create a GitHub account

#### Step 4: Sign up on GitHub
1. Go to https://github.com
2. Click **Sign up** in the top-right corner
3. Enter your email address, create a password, and choose a username
   - Your username will appear in your dashboard URL, e.g. `https://github.com/your-username`
4. Complete the verification puzzle and click **Create account**
5. Check your email and verify your address

#### Step 5: Sign in
Go back to https://github.com and sign in with your new account.

---

### PART 3 — Create a new repository on GitHub

#### Step 6: Start a new repo
1. Once signed in, click the **+** icon in the top-right corner
2. Select **New repository**

#### Step 7: Configure the repository
Fill in the form like this:

| Field | Value |
|-------|-------|
| Repository name | `bi-dashboard` |
| Description | My BI Dashboard (optional) |
| Visibility | **Public** ← important for free GitHub Pages |
| Initialize this repository with a README | **Leave unchecked** ← you already have files |

Click **Create repository**.

#### Step 8: Copy your repository URL
On the next screen you'll see a page with setup instructions. Look for the HTTPS URL — it looks like:
```
https://github.com/your-username/bi-dashboard.git
```
Copy this URL — you'll need it in Part 4.

---

### PART 4 — Push your project files to GitHub

#### Step 9: Open PowerShell in your project folder
1. Open **File Explorer** and navigate to your project folder:  
   `C:\Users\anshul.soni\Downloads\Website hosting Test`
2. Click on the address bar at the top of File Explorer
3. Type `powershell` and press **Enter**  
   → This opens PowerShell already pointing to your project folder

#### Step 10: Initialize Git and push
Run these commands **one at a time**, pressing Enter after each:

```
git init
```
> Initializes a Git repository in your project folder.

```
git add .
```
> Stages all files to be committed.

```
git commit -m "Initial commit: BI dashboard"
```
> Saves a snapshot of your files.

```
git branch -M main
```
> Renames the default branch to `main`.

```
git remote add origin https://github.com/YOUR_USERNAME/bi-dashboard.git
```
> Links your local folder to the GitHub repo. **Replace `YOUR_USERNAME`** with your actual GitHub username.

```
git push -u origin main
```
> Uploads all your files to GitHub.

When you run `git push`, a window will pop up asking you to sign in to GitHub — follow the prompts and authorize Git to access your account.

#### Step 11: Verify the upload
Go to `https://github.com/YOUR_USERNAME/bi-dashboard` in your browser. You should see all your files listed there: `index.html`, `css/`, `js/`, `data/`, `README.md`.

---

### PART 5 — Enable GitHub Pages (publish the website)

#### Step 12: Go to repository Settings
In your GitHub repository, click the **Settings** tab at the top (not your account settings — the one inside the repo).

#### Step 13: Find the Pages section
In the left sidebar, scroll down and click **Pages**.

#### Step 14: Configure the source
Under **Build and deployment**:
1. Source: select **Deploy from a branch**
2. Branch: select **main**
3. Folder: keep it as **/ (root)**
4. Click **Save**

#### Step 15: Wait ~1–2 minutes
GitHub will build and deploy your site. Refresh the Pages settings page after a minute — you'll see a green banner that says:

> ✅ Your site is live at `https://YOUR_USERNAME.github.io/bi-dashboard/`

Click the link — your dashboard is now live on the internet!

---

### PART 6 — Updating the dashboard later

Whenever you make changes to your files and want to republish:

```
git add .
git commit -m "Update dashboard"
git push
```

GitHub Pages will automatically redeploy within about 60 seconds.

---

### Troubleshooting

**`git push` asks for username/password every time**  
Run `git config --global credential.helper manager` to save your credentials.

**The page shows a 404 error**  
- Make sure your file is named exactly `index.html` (lowercase)
- Double-check the Pages settings are set to the `main` branch and `/ (root)`

**Charts don't appear on the live site**  
- Open browser DevTools (F12) → Console tab and check for errors
- Make sure all file paths in `index.html` are relative (no `C:\` drive paths)
