# 🔐 User Authentication System - Complete Guide

## Problem Solved ✅

**Issue:** Anyone could delete or edit ads posted by others

**Solution:** New login/registration system where:
- Only you can edit/delete YOUR ads
- Each user needs to register with a phone number
- Login required to post ads
- Login required to manage ads

---

## How It Works

### Registration (New Users)

1. Click "🔐 Login" in navbar
2. Click "Register" tab
3. Fill in:
   - Full Name
   - Phone Number
   - Email (optional)
   - Password (min 6 characters)
   - Confirm Password
4. Click "Create Account"
5. ✅ Account created & auto-logged in!

### Login (Existing Users)

1. Click "🔐 Login" in navbar
2. Enter:
   - Phone Number
   - Password
3. Click "Login"
4. ✅ Logged in! Navbar shows your name

### Logout

1. Click "Logout" button (appears when logged in)
2. ✅ Logged out successfully

---

## Demo Account (For Testing)

**Phone:** +94 71 234 5678
**Password:** john123

Use this to test the system before creating your own account!

---

## Features Protected by Login

| Feature | Before | After |
|---------|--------|-------|
| **Post Ad** | Anyone | ✅ Login required |
| **Edit Ad** | Anyone could edit any ad | ✅ Only owner can edit |
| **Delete Ad** | Anyone could delete any ad | ✅ Only owner can delete |
| **My Ads** | Shows all ads | ✅ Shows only YOUR ads |
| **Mark as Sold** | Anyone could do it | ✅ Only owner can do it |

---

## User Data Stored

When you register, the system stores:
- ✅ Your name
- ✅ Your phone number
- ✅ Your email
- ✅ Your password (hashed for security)
- ✅ Account creation date

**NOT stored:**
- ❌ Payment info
- ❌ Personal documents
- ❌ Browser history
- ❌ IP address

---

## Security Details

### Password Security
- Passwords are hashed (not stored as plain text)
- Minimum 6 characters required
- Must confirm password on registration

### Ownership Protection
- Each ad is linked to poster's phone number
- Only logged-in users matching phone can edit/delete
- System verifies ownership before any action

### Session Management
- Login stored in browser's localStorage
- Logout clears all session data
- Auto-redirects to login if session expires

---

## Step-by-Step: First Time User

### Step 1: Register Account

```
1. Go to: login.html (click 🔐 Login in navbar)
2. Click "Register" tab
3. Enter:
   Name: Your Name
   Phone: +94 71 234 5678
   Email: your@email.com
   Password: Your123Pass
   Confirm: Your123Pass
4. Click "Create Account"
5. ✅ Account created!
```

### Step 2: Post Your First Ad

```
1. Click "Post Ad" in navbar
2. Fill ad details (no redirect needed anymore!)
3. Upload photos
4. Click "Post Your Ad For Free"
5. ✅ Ad posted under YOUR account!
```

### Step 3: Manage Your Ad

```
1. Click "My Ads" in navbar
2. See only YOUR ads
3. Click "View", "Edit", or "Delete"
4. ✅ Only you can modify!
```

### Step 4: Logout (Optional)

```
1. Click "Logout" button (next to your name)
2. ✅ Logged out!
3. To login again, click 🔐 Login
```

---

## Common Questions

### Q: What if I forget my password?
A: Password reset feature will be added soon. For now, you can ask admin to reset it (future feature).

### Q: Can I change my phone number?
A: Currently no. We'll add this feature soon. Contact support for help.

### Q: Can I use email instead of phone to login?
A: Currently phone number is required. Email is optional.

### Q: What if someone knows my password?
A: Change your password immediately! Feature coming soon.

### Q: Can I delete my account?
A: Yes! (Feature available in future). Your ads will also be deleted.

### Q: Is my data safe?
A: Yes! All stored locally in your browser. No data sent to servers.

### Q: What if I clear my browser cache?
A: Your account data will be lost. Keep it safe!

### Q: Can one phone number have multiple accounts?
A: No! Each phone number = one account only.

### Q: Can I have multiple accounts?
A: Yes! Register different phone numbers for different accounts.

---

## Account Management

### View Your Account Info (Coming Soon)
- Your registered name
- Phone number
- Email address
- Account creation date
- Total ads posted
- Total views received

### Change Password (Coming Soon)
- Old password verification
- New password entry
- Confirmation

### Delete Account (Coming Soon)
- Delete your account
- Delete all your ads
- Permanent action!

---

## Files Modified

### New Files
- `login.html` - Login/Register page
- `js/auth.js` - Authentication system

### Updated Files
- `js/post-ad.js` - Require login to post
- `js/my-ads.js` - Show only user's ads, verify ownership
- `post-ad.html` - Include auth.js
- `my-ads.html` - Include auth.js
- `ad-detail.html` - Include auth.js
- `index.html` - Add login link, user info
- `css/style.css` - Style login button & user info

---

## System Architecture

```
User Registration
    ↓
Phone + Password stored (hashed)
    ↓
User Login
    ↓
Session created in localStorage
    ↓
User can Post Ads
    ↓
Ads linked to User's phone
    ↓
Only that user can edit/delete
    ↓
Logout clears session
```

---

## Technical Details

### Storage
- User accounts stored in localStorage
- Encrypted passwords (hashed with simple algorithm)
- Session info in separate localStorage entry

### Session
- Login creates session object
- Contains: userId, phone, name, email, loginTime
- Cleared on logout
- Checked before sensitive operations

### Validation
- Phone number required (unique)
- Password min 6 characters
- Password confirmation required
- Name required
- Email optional

---

## Protecting Your Account

### Best Practices

✅ **DO:**
- Use a strong password (mix numbers & letters)
- Don't share your password with anyone
- Logout after each session
- Use your real phone number
- Remember your password

❌ **DON'T:**
- Share password with friends
- Use same password everywhere
- Click "login" on unknown websites
- Forget to logout on shared computers

---

## Admin Features (Future)

Coming soon:
- Reset forgotten passwords
- Delete user accounts
- View user statistics
- Block/unblock users
- Moderate ads for each user

---

## Troubleshooting

### "Phone number not found" Error
- Check spelling of phone number
- Use format: +94 XX XXX XXXX
- Make sure you registered first

### "Incorrect password" Error
- Check caps lock
- Verify password spelling
- Demo password is: john123

### "Phone number already registered" Error
- This phone is already used
- Use different phone for new account
- Or login with that phone

### "Passwords do not match" Error
- Confirmation doesn't match password
- Retype both passwords carefully

### Login page not loading
- Check browser console (F12)
- Clear cache: Ctrl+Shift+Delete
- Try different browser

---

## Data Flow Diagram

```
┌─────────────────────────────────────┐
│     User Registration               │
│  (Name, Phone, Email, Password)     │
└─────────────┬───────────────────────┘
              ↓
┌─────────────────────────────────────┐
│   Validate Input                    │
│  (Phone unique? Pass min 6 chars?)   │
└─────────────┬───────────────────────┘
              ↓
┌─────────────────────────────────────┐
│   Hash Password                     │
│  (Convert to secure hash)           │
└─────────────┬───────────────────────┘
              ↓
┌─────────────────────────────────────┐
│   Store User in localStorage        │
│  (Phone, Name, Email, Hash)         │
└─────────────┬───────────────────────┘
              ↓
┌─────────────────────────────────────┐
│   Create Login Session              │
│  (userId, phone, name, loginTime)   │
└─────────────┬───────────────────────┘
              ↓
       ✅ LOGGED IN!
```

---

## Moving Forward

### Your Checklist

- [ ] Read this guide completely
- [ ] Register a new account
- [ ] Test login with demo account
- [ ] Post your first ad
- [ ] Go to "My Ads" page
- [ ] Try to delete/edit your ad
- [ ] Verify only YOUR ads are shown
- [ ] Logout and login again
- [ ] Share your account with trusted people

### Next Features

- [ ] Password reset
- [ ] Account management page
- [ ] Edit account info
- [ ] Delete account
- [ ] User profile page
- [ ] User ratings & reviews
- [ ] Seller verification badges

---

## Support

If you have issues:
1. Read this guide
2. Check troubleshooting section
3. Try demo account first
4. Clear browser cache
5. Try different browser
6. Contact support (coming soon)

---

**System Created:** November 17, 2025
**Status:** ✅ LIVE & WORKING
**Version:** 1.0
**Cost:** FREE
