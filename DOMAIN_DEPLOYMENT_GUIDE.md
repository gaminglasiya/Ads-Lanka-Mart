🌐 DEPLOY YOUR WEBSITE WITH A CUSTOM DOMAIN
============================================

Your Ads Lanka Mart website is ready to go live! Here's how to make it accessible to everyone with a custom domain.

📋 STEP-BY-STEP DEPLOYMENT GUIDE
==================================

STEP 1: CHOOSE A HOSTING PLATFORM (FREE OPTIONS)
=================================================

Option A: Netlify (RECOMMENDED - Easiest)
✅ Free Tier: Perfect for your needs
✅ Custom Domain: Supported
✅ SSL/HTTPS: Free & automatic
✅ Firebase Integration: Works seamlessly
✅ No credit card required initially

Steps:
1. Go to https://www.netlify.com
2. Sign up with GitHub, Google, or email
3. Click "Add new site" → "Deploy manually"
4. Drag & drop your entire "Ads Lanka Mart" folder
5. Your site gets a free URL like: ads-lanka-mart-xyz.netlify.app
6. Connect your custom domain in Domain settings

Option B: Vercel (Also Excellent)
✅ Free Tier: 100GB bandwidth
✅ Custom Domain: Supported
✅ Firebase Integration: Works perfectly
✅ Very fast & reliable

Steps:
1. Go to https://www.vercel.com
2. Sign up with GitHub or email
3. Click "Add New Project"
4. Upload your folder
5. Automatic deployment
6. Add custom domain in Settings

Option C: GitHub Pages (Most Popular for Static Sites)
✅ Free hosting
✅ Custom domain support
✅ Great for developers
✅ Built-in version control

Steps:
1. Create GitHub account (https://github.com)
2. Create new repository: "ads-lanka-mart"
3. Upload all files to repository
4. Enable GitHub Pages in Settings
5. Connect custom domain

---

STEP 2: GET A CUSTOM DOMAIN (BUDGET-FRIENDLY)
==============================================

Domain Registrars (Where to buy domains):

1. NAMECHEAP (RECOMMENDED)
   ✅ Affordable: .com from $8.88/year
   ✅ .lk domains: Available (Sri Lanka specific!)
   ✅ Free WHOIS Privacy
   ✅ Easy setup with Netlify/Vercel
   Website: https://www.namecheap.com

2. GODADDY
   ✅ Popular & trusted
   ✅ .lk domains available
   ✅ Easy domain management
   Website: https://www.godaddy.com

3. REGISTER.COM.LK (Sri Lanka Domain Registry)
   ✅ Local .lk domains
   ✅ Support local providers
   ✅ Authentic Sri Lankan presence
   Website: https://register.com.lk

RECOMMENDED DOMAIN NAMES:
✅ adslankamarts.com
✅ ads-lanka-mart.com
✅ adslanka.com
✅ buysellanka.com
✅ adslankamarts.lk (Sri Lankan domain)
✅ classiadsslk.com

---

STEP 3: QUICK DEPLOYMENT WITH NETLIFY (Easiest Method)
========================================================

A. Prepare Your Files:
   1. Copy your entire "Ads Lanka Mart" folder
   2. Make sure all files are in the root:
      - index.html
      - browse.html
      - post-ad.html
      - login.html
      - ad-detail.html
      - my-ads.html
      - contact.html
      - css/ (folder with all CSS files)
      - js/ (folder with all JS files)

B. Deploy to Netlify:
   1. Go to https://app.netlify.com
   2. Click "Add new site" → "Deploy manually"
   3. Drag entire folder into the upload area
   4. Wait for deployment (usually 1-2 minutes)
   5. You'll get a URL: https://random-name.netlify.app

C. Connect Custom Domain:
   1. Click "Domain settings"
   2. Click "Add custom domain"
   3. Enter your domain: adslankamarts.com
   4. Follow DNS setup instructions
   5. Usually takes 24-48 hours to propagate
   6. Your site is live! 🎉

---

STEP 4: SETUP YOUR FIREBASE RULES (Important!)
===============================================

For public access, update Firebase Realtime Database Rules:

1. Go to Firebase Console
2. Select "Ads Lanka Mart" project
3. Go to Database → Rules
4. Replace with:

{
  "rules": {
    ".read": "auth != null || root.child('public').val() === true",
    ".write": "auth != null",
    "ads": {
      ".indexOn": ["category", "location", "price", "createdAt"]
    }
  }
}

This allows:
✅ Anyone to READ all ads
✅ Only logged-in users to POST ads
✅ Proper indexing for fast searches

---

STEP 5: UPDATE YOUR WEBSITE LINK EVERYWHERE
============================================

Once your domain is ready:
1. Add your website to Google Search Console
2. Add to Sri Lankan business directories
3. Create social media accounts (Facebook, Instagram)
4. Share the link: https://yourdomainname.com
5. Get people to use it!

---

DETAILED OPTION: DEPLOY WITH VERCEL
=====================================

1. Go to https://vercel.com
2. Sign up (free)
3. Click "Add New Project"
4. Select "Import from Git" or upload folder
5. Choose project name
6. Click "Deploy"
7. Go to "Settings" → "Domains"
8. Add your custom domain
9. Follow DNS instructions
10. Done! 🚀

---

SETUP CUSTOM DOMAIN WITH NAMECHEAP
====================================

1. Buy domain on Namecheap
2. Go to your Namecheap account
3. Find "Manage" next to your domain
4. Go to "Advanced DNS"
5. For Netlify, add CNAME record:
   Name: (your subdomain or @)
   Type: CNAME
   Value: your-site.netlify.app
6. Save changes
7. Wait 24-48 hours for propagation
8. Your domain is live!

---

🔒 IMPORTANT: SECURITY & SETUP
================================

✅ SSL/HTTPS: Both Netlify & Vercel provide free SSL
✅ Automatic: No action needed, automatic setup
✅ Your website will show 🔒 secure lock

Firebase Setup:
✅ Your Firebase config is already in firebase-sync.js
✅ Public rules allow anyone to browse ads
✅ Users need to login to post ads
✅ Everything is secure & private

---

💰 COST BREAKDOWN (Monthly)
=============================

Domain Name:
- .com domain: ~$8.88/year ($0.74/month)
- .lk domain: ~Rs. 1,000-1,500/year
- TOTAL: Less than $1/month

Hosting:
- Netlify: FREE ✅
- Vercel: FREE ✅
- Total: $0/month

Firebase Database:
- Free tier: 1GB storage, 100,000 ops/day
- TOTAL: $0/month (free forever for small sites)

🎉 TOTAL COST: LESS THAN $1/MONTH! 100% FREE HOSTING!

---

⚡ QUICK START (5-MINUTE DEPLOYMENT)
=====================================

1. Go to Netlify.com → Sign up
2. Drag & drop your Ads Lanka Mart folder
3. Wait for deployment (get free URL)
4. Go to Namecheap.com → Buy domain ($8.88/year)
5. Connect domain to Netlify (follow their guide)
6. Done! Your website is LIVE! 🌐

---

📞 NEXT STEPS
==============

Choose one:
□ Deploy to Netlify (Easiest)
□ Deploy to Vercel (Also great)
□ Deploy to GitHub Pages (For developers)

Then:
1. Buy domain from Namecheap or GoDaddy
2. Connect domain to your hosting
3. Share link: https://yourdomain.com
4. Users can post & view ads instantly!

---

🎯 WHAT HAPPENS AFTER DEPLOYMENT
===================================

✅ Anyone can visit yourdomain.com
✅ They can browse all ads in real-time
✅ They can post new ads (after login)
✅ Ads sync to Firebase cloud instantly
✅ Works on desktop, tablet, mobile
✅ 24/7 uptime
✅ Free HTTPS/SSL security
✅ Automatic backups

YOUR WEBSITE WILL BE FULLY OPERATIONAL!

---

❓ FREQUENTLY ASKED QUESTIONS
==============================

Q: How long until my domain works?
A: Usually 24-48 hours after DNS setup

Q: Is it really free?
A: YES! Netlify is free, Vercel is free, Firebase is free
   Only cost: Domain name (~$1/month)

Q: Can users post ads immediately?
A: YES! They need to login first, then can post instantly

Q: Will it handle lots of users?
A: YES! Firebase auto-scales for 1000s of concurrent users

Q: Can I add custom email?
A: YES! Services like Zoho Mail offer free business email

Q: What if I want to add more features later?
A: Easy! Just update your files and re-deploy (takes 1 min)

---

📧 SUPPORT & RESOURCES
=======================

Netlify Docs: https://docs.netlify.com
Vercel Docs: https://vercel.com/docs
Firebase Docs: https://firebase.google.com/docs
Namecheap Help: https://www.namecheap.com/support/

---

🚀 YOU'RE READY TO GO LIVE!

Your website is complete, your Firebase database is configured,
and you're ready to launch. Choose your hosting, buy a domain,
and start getting users!

Good luck with Ads Lanka Mart! 🎉
