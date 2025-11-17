🍃 MONGODB ATLAS SETUP GUIDE
============================

Replace Firebase with MongoDB - Free & Easy!

STEP 1: CREATE MONGODB ACCOUNT
=============================

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click "Start Free"
3. Sign up with:
   - Email: your email
   - Password: create password
   - Verify email

4. Create Organization & Project:
   - Organization name: "Ads Lanka Mart"
   - Project name: "ads-lanka-mart"
   - Click "Continue"

---

STEP 2: CREATE FREE CLUSTER
===========================

1. Select "M0 Sandbox" (FREE tier)
2. Choose region: Asia (closest to Sri Lanka)
3. Click "Create Deployment"
4. Wait 2-3 minutes for cluster to be ready

---

STEP 3: CREATE DATABASE USER
=============================

1. Go to "Database Access" (left menu)
2. Click "Add Database User"
3. Enter:
   - Username: ads_user
   - Password: Create strong password (copy it!)
   - Click "Add User"

4. Go to "Network Access"
5. Click "Add IP Address"
6. Select "Allow access from anywhere"
7. Confirm

---

STEP 4: GET CONNECTION STRING
=============================

1. Go back to "Databases" (left menu)
2. Click "Connect" button
3. Select "Drivers"
4. Choose "Node.js" and version "5.x"
5. Copy the connection string:

Example:
mongodb+srv://ads_user:PASSWORD@cluster0.xxxxx.mongodb.net/ads-lanka-mart?retryWrites=true&w=majority

REPLACE PASSWORD WITH YOUR PASSWORD!

---

STEP 5: CREATE .ENV FILE
========================

In your project root (c:\Users\Rezox\Desktop\Ads Lanka Mart\)

Create file: .env

Content:
MONGODB_URI=mongodb+srv://ads_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ads-lanka-mart?retryWrites=true&w=majority
DB_NAME=ads-lanka-mart

Save it!

---

STEP 6: UPDATE YOUR WEBSITE
===========================

Replace firebase-sync.js with mongodb-sync.js

The new file will:
✅ Connect to MongoDB
✅ Save ads to cloud
✅ Fetch all ads in real-time
✅ Sync across devices
✅ Delete/update ads
✅ All FREE!

---

READY? LET'S GO!
================

Follow these 6 steps above, then tell me:
- Your MongoDB Connection String
- Your Database Username & Password

I'll do the rest! 🚀
