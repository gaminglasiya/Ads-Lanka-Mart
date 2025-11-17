📦 GITHUB SETUP & DEPLOYMENT GUIDE
===================================

Push your Ads Lanka Mart to GitHub and deploy it live!

🚀 QUICK START (10 Minutes)
===========================

STEP 1: CREATE GITHUB ACCOUNT
=============================
1. Go to https://github.com/signup
2. Enter email, password, username
3. Verify email
4. Done!

---

STEP 2: CREATE NEW REPOSITORY
=============================
1. Go to https://github.com/new
2. Repository name: ads-lanka-mart
3. Description: "Free classifieds platform like ikman.lk"
4. Choose "Public" (so others can see it)
5. ✓ Check "Add a README file"
6. Click "Create repository"

---

STEP 3: PUSH YOUR CODE TO GITHUB
=================================

Option A: Using Git Command Line (Recommended)
==============================================

1. Install Git:
   - Windows: Download from https://git-scm.com/download/win
   - Install with default settings
   - Restart your computer

2. Open PowerShell/Terminal in your project folder:
   - Navigate to: c:\Users\Rezox\Desktop\Ads Lanka Mart
   - Right-click → "Open PowerShell here"
   - Or use: cd "c:\Users\Rezox\Desktop\Ads Lanka Mart"

3. Initialize git and push:

   git config --global user.name "Your GitHub Username"
   git config --global user.email "your-github-email@example.com"
   
   git init
   git add .
   git commit -m "Initial commit: Ads Lanka Mart website with Firebase integration"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/ads-lanka-mart.git
   git push -u origin main

   (Replace YOUR-USERNAME with your actual GitHub username)

4. First time, you might need to authenticate:
   - Click the link that appears
   - Authorize GitHub
   - Done!

Option B: Using GitHub Desktop (Easier)
========================================

1. Download GitHub Desktop:
   https://desktop.github.com

2. Install and open it

3. Click "File" → "Clone repository"

4. Select "Create a New Repository Locally"

5. Name: ads-lanka-mart
   Local Path: Choose your project folder
   Initialize with README: ✓

6. Add your files:
   - Open folder: c:\Users\Rezox\Desktop\Ads Lanka Mart
   - Copy ALL files to the repo folder

7. In GitHub Desktop:
   - Type commit message: "Initial commit: Ads Lanka Mart with Firebase"
   - Click "Commit to main"
   - Click "Publish repository"

8. Done! Your code is on GitHub!

---

STEP 4: VERIFY ON GITHUB
=========================

1. Go to https://github.com/YOUR-USERNAME/ads-lanka-mart
2. You should see all your files:
   - index.html
   - browse.html
   - post-ad.html
   - login.html
   - css/
   - js/
   - etc.

3. If you see all files → Success! ✅

---

STEP 5: DEPLOY TO NETLIFY (FREE HOSTING)
=========================================

1. Go to https://app.netlify.com

2. Click "Add new site" → "Import an existing project"

3. Select "GitHub" as your provider

4. Authorize Netlify to access your GitHub

5. Select repository: ads-lanka-mart

6. Leave build settings as default

7. Click "Deploy site"

8. Wait 2-3 minutes for deployment

9. You'll get a URL: https://your-site-name.netlify.app

10. Share this link with anyone!

---

STEP 6: CONNECT YOUR CUSTOM DOMAIN (Optional)
==============================================

1. Buy domain from Namecheap: https://www.namecheap.com
   (Example: adslankamarts.com for $8.88/year)

2. In Netlify:
   - Go to Site Settings → Domain management
   - Click "Add custom domain"
   - Enter your domain: adslankamarts.com

3. Follow DNS setup instructions

4. Wait 24-48 hours for domain to propagate

5. Your site is live! 🌐

---

EXAMPLE COMMANDS (Copy & Paste)
================================

First time setup:
-----------------
git config --global user.name "John Doe"
git config --global user.email "john@example.com"
cd "c:\Users\Rezox\Desktop\Ads Lanka Mart"
git init
git add .
git commit -m "Initial commit: Ads Lanka Mart website"
git branch -M main
git remote add origin https://github.com/yourusername/ads-lanka-mart.git
git push -u origin main

After making changes:
---------------------
cd "c:\Users\Rezox\Desktop\Ads Lanka Mart"
git add .
git commit -m "Update: description of changes"
git push

---

WHAT TO INCLUDE IN YOUR REPO
=============================

✅ DO Include:
- All HTML files (index.html, browse.html, etc.)
- All CSS files (css/style.css, css/responsive.css)
- All JavaScript files (js/db.js, js/auth.js, js/firebase-sync.js, etc.)
- Images folder (if you have it)
- All documentation files

❌ DO NOT Include:
- node_modules/ (if you add any)
- .env files with secrets
- node_modules folder
- .git folder (Git handles this)

✅ Optional but Recommended:
- README.md (description of project)
- LICENSE file
- .gitignore file (to exclude unwanted files)

---

CREATE A README.MD FILE
======================

Create a file called "README.md" in your project root with:

```markdown
# Ads Lanka Mart

🛍️ Free classifieds platform for buying and selling items locally in Sri Lanka.

## Features

✅ Post ads for free
✅ Browse all ads in real-time
✅ User authentication with login/register
✅ Cloud database with Firebase
✅ Responsive design (works on mobile & desktop)
✅ Filter by category, location, price
✅ Upload images
✅ 100% free - no fees!

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: Firebase Realtime Database
- **Authentication**: Custom auth with password hashing
- **Hosting**: Netlify/Vercel
- **Live Demo**: [Visit Website](https://yourdomain.com)

## Categories

- Vehicles
- Phones & Tablets
- Electronics
- Property
- Jobs
- Fashion & Accessories
- Furniture
- Services

## How to Use

1. **Post an Ad**: Click "Post" → Fill form → Upload images → Post
2. **Browse Ads**: Click "Browse" → Filter by category/location → Click to view details
3. **Login**: Click "Login" → Register or login with phone number
4. **My Ads**: Manage your posted ads (edit, delete, mark as sold)

## Demo Account

- Phone: +94 71 234 5678
- Password: john123

## Installation (For Developers)

1. Clone repository:
```bash
git clone https://github.com/yourusername/ads-lanka-mart.git
```

2. Open index.html in browser (or use live server)

3. That's it! No setup needed - uses Firebase

## Firebase Setup

1. Create Firebase project at https://firebase.google.com
2. Create Realtime Database
3. Get your config from Firebase Console
4. Update js/firebase-sync.js with your config

## Deployment

### Option 1: Netlify (Recommended)
1. Go to https://netlify.com
2. Connect your GitHub repo
3. Click "Deploy"
4. Done! 🚀

### Option 2: Vercel
1. Go to https://vercel.com
2. Import your GitHub repo
3. Click "Deploy"
4. Done! 🚀

## Custom Domain

1. Buy domain (Namecheap, GoDaddy, etc.)
2. Connect to your hosting provider (Netlify/Vercel)
3. Wait 24-48 hours
4. Your domain is live!

## Features in Development

- Messaging between buyers/sellers
- User ratings & reviews
- Advanced search filters
- Saved searches & favorites
- Admin dashboard

## Contributing

Feel free to fork, modify, and use for your own projects!

## License

MIT License - Free to use and modify

## Support

For issues or questions, please create an issue in GitHub

## Author

Created by [Your Name]

---

**Built with ❤️ for Sri Lanka**
```

---

STEP-BY-STEP: PUSH TO GITHUB
=============================

1. Open PowerShell as Administrator:
   - Press Windows key
   - Type "PowerShell"
   - Right-click → "Run as Administrator"

2. Navigate to your project:
   cd "c:\Users\Rezox\Desktop\Ads Lanka Mart"

3. Check if Git is installed:
   git --version
   (If error, download Git from https://git-scm.com)

4. Setup Git credentials:
   git config --global user.name "Your Name"
   git config --global user.email "your-email@example.com"

5. Initialize Git:
   git init

6. Add all files:
   git add .

7. Create first commit:
   git commit -m "Initial commit: Ads Lanka Mart classifieds platform"

8. Rename branch to main (if needed):
   git branch -M main

9. Add remote (replace YOUR-USERNAME):
   git remote add origin https://github.com/YOUR-USERNAME/ads-lanka-mart.git

10. Push to GitHub:
    git push -u origin main

11. Authenticate if prompted:
    - GitHub will open browser
    - Click "Authorize"
    - Done!

---

AFTER PUSHING TO GITHUB
======================

Update your website:
   1. Make changes to files locally
   2. Open PowerShell in project folder
   3. Run:
      git add .
      git commit -m "Description of changes"
      git push

That's it! Changes automatically appear on GitHub and redeploy on Netlify!

---

USEFUL GIT COMMANDS
====================

Check status:
git status

See all commits:
git log

Create new branch:
git checkout -b feature-name

Switch branches:
git checkout branch-name

Delete branch:
git branch -d branch-name

---

YOUR GITHUB REPO CHECKLIST
============================

□ GitHub account created
□ Repository created
□ Code pushed to GitHub
□ README.md file added
□ Deployed to Netlify
□ Domain connected (optional)
□ Website is live!

---

BENEFITS OF GITHUB
====================

✅ Free code hosting
✅ Version control (track changes)
✅ Backup of your code
✅ Share code with others
✅ Easy deployment to Netlify/Vercel
✅ Track issues & bugs
✅ Collaborate with team members
✅ Portfolio for developers
✅ Open source contribution friendly

---

DEPLOYMENT FLOW
================

Your Computer
    ↓ (git push)
GitHub Repository
    ↓ (auto-deploy)
Netlify
    ↓
Live Website: yourdomain.com
    ↓
Anyone can visit and use!

---

LIVE EXAMPLE
=============

Your website will be accessible at:
https://ads-lanka-mart-xxx.netlify.app
(or your custom domain)

Anyone can:
✅ Browse all ads
✅ Post new ads
✅ View ad details
✅ See real-time updates
✅ Access from any device
✅ Use 100% free

---

NEXT STEPS
===========

1. Create GitHub account (free)
2. Create repository "ads-lanka-mart"
3. Push your code
4. Deploy to Netlify (free)
5. Buy domain (optional, ~$1/month)
6. Share link with everyone!

🎉 Your website will be LIVE and accessible to the world!

Need help? Check:
- GitHub Docs: https://docs.github.com
- Netlify Docs: https://docs.netlify.com
- Git Tutorial: https://git-scm.com/book

Happy coding! 🚀
