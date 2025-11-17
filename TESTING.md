# Website Testing Checklist

## Before You Launch

Follow this checklist to ensure everything works perfectly:

## 🏠 Home Page Tests

### Navigation
- [ ] Logo links to home page
- [ ] "Home" nav link works
- [ ] "Browse Ads" nav link works
- [ ] "Post Ad" nav link works
- [ ] "My Ads" nav link works
- [ ] "Contact" nav link works
- [ ] Post Ad button works

### Hero Section
- [ ] Hero section displays correctly
- [ ] Search bar is visible
- [ ] Search button works
- [ ] Can press Enter to search

### Categories
- [ ] All 8 categories visible (Vehicles, Phones, Electronics, Property, Jobs, Fashion, Furniture, Services)
- [ ] Category cards have icons
- [ ] Category cards are clickable
- [ ] Clicking category filters by that category

### Featured Listings
- [ ] Featured listings display
- [ ] At least 8 sample ads show
- [ ] Listing cards show: Title, Price, Location, Date
- [ ] Clicking listing opens detail page

### Footer
- [ ] Footer displays all sections
- [ ] Footer links are clickable
- [ ] Contact info is visible

## 🔍 Browse Page Tests

### Display
- [ ] Page loads with listings
- [ ] Grid layout displays correctly
- [ ] Sidebar with filters visible
- [ ] Sample ads showing

### Category Filter
- [ ] Can select category from dropdown
- [ ] Listings filter by category
- [ ] "All Categories" option works

### Price Filter
- [ ] Can enter min price
- [ ] Can enter max price
- [ ] Filters work together
- [ ] Works with other filters

### Location Filter
- [ ] Location dropdown has options
- [ ] Can filter by location
- [ ] Multiple locations available (Colombo, Gampaha, etc.)

### Condition Filter
- [ ] Checkboxes for New, Like New, Used
- [ ] Can select multiple conditions
- [ ] Filtering works correctly

### Search
- [ ] Can type in search box
- [ ] Search filters results
- [ ] Search is case-insensitive
- [ ] Works with other filters

### Sorting
- [ ] Latest First works
- [ ] Price Low to High works
- [ ] Price High to Low works
- [ ] Sorting updates display

### Reset Button
- [ ] Reset clears all filters
- [ ] Shows all listings again

## ➕ Post Ad Page Tests

### Contact Information
- [ ] Name field required
- [ ] Phone field required
- [ ] Email field optional
- [ ] Location dropdown works

### Ad Details
- [ ] Title field works
- [ ] Description textarea works
- [ ] Price field accepts numbers
- [ ] Category dropdown works
- [ ] Condition dropdown works

### Form Validation
- [ ] Required fields show error if empty
- [ ] Can't submit without required fields
- [ ] Phone number validation
- [ ] Price must be number

### Form Submission
- [ ] Success message appears
- [ ] Redirects to ad detail page
- [ ] Ad appears in listings
- [ ] Ad appears in My Ads

### Terms Acceptance
- [ ] Terms checkbox required
- [ ] Safety checkbox required
- [ ] Can't submit without both checked

## 📄 Ad Detail Page Tests

### Display
- [ ] Ad title shows
- [ ] Price displays correctly
- [ ] Description shows in full
- [ ] All details visible (category, location, date, ID)

### Images
- [ ] Main image displays
- [ ] Thumbnail images show (if multiple)
- [ ] Can click thumbnail to change main image
- [ ] Images are emoji symbols

### Seller Information
- [ ] Seller name displays
- [ ] Seller location displays
- [ ] Phone number shows as link
- [ ] Email shows as link

### Contact Buttons
- [ ] Call Seller button works
- [ ] Message Seller button works
- [ ] Both show seller contact info

### Related Listings
- [ ] Shows related ads from same category
- [ ] Displays up to 6 related ads
- [ ] Related ads are clickable
- [ ] Doesn't include the current ad

### Safety Tips
- [ ] Safety tips section visible
- [ ] All tips display clearly
- [ ] Report button visible

## 👤 My Ads Page Tests

### Navigation
- [ ] Can access from nav menu
- [ ] Page loads correctly
- [ ] Tabs visible (Active, Sold, Drafts)

### Post New Ad
- [ ] Post new ad when no ads exist
- [ ] Instructions clear
- [ ] Button links to post ad page

### Tab Switching
- [ ] Active tab loads first
- [ ] Can click Sold tab
- [ ] Can click Drafts tab
- [ ] Content changes per tab

### Ad Management
- [ ] View button opens ad detail
- [ ] Edit button is functional (shows alert for now)
- [ ] Delete button removes ad
- [ ] Mark Sold button changes status
- [ ] Ads move to correct tab

### Display
- [ ] Ads show thumbnail
- [ ] Title displays
- [ ] Category shows
- [ ] Location shows
- [ ] Posted date shows
- [ ] View count displays
- [ ] Price shows clearly

## 📧 Contact Page Tests

### Contact Form
- [ ] Name field works
- [ ] Email field works
- [ ] Phone field works
- [ ] Subject dropdown has options
- [ ] Message textarea works
- [ ] Submit button works

### Form Validation
- [ ] Required fields marked with *
- [ ] Can't submit empty form
- [ ] Email format validation
- [ ] Shows error messages

### Contact Information
- [ ] Email address displays
- [ ] Phone number shows
- [ ] Office location shows
- [ ] Working hours display
- [ ] FAQ link present

### Success
- [ ] Success message appears
- [ ] Form resets after submit
- [ ] Redirects to home (optional)

## 📱 Mobile Responsiveness Tests

### Viewport
- [ ] Works on 320px width (small phone)
- [ ] Works on 480px width (phone)
- [ ] Works on 768px width (tablet)
- [ ] Works on 1024px width (desktop)

### Navigation
- [ ] Nav menu readable on mobile
- [ ] Logo visible and clickable
- [ ] Post button accessible
- [ ] No horizontal scrolling

### Layout
- [ ] Sidebar hides on mobile
- [ ] Content takes full width
- [ ] Images scale properly
- [ ] Text readable without zooming

### Forms
- [ ] Forms fill full width on mobile
- [ ] Input fields touch-friendly
- [ ] Submit button easily clickable

### Images
- [ ] Images load properly
- [ ] Aspect ratio maintained
- [ ] No distortion

## 🔧 Technical Tests

### Browser Compatibility
- [ ] Works in Chrome
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Works in Edge

### JavaScript
- [ ] Console shows no errors (F12)
- [ ] All functions working
- [ ] No 404 errors for files
- [ ] localStorage working

### Performance
- [ ] Page loads quickly
- [ ] No lag when scrolling
- [ ] Filtering is instant
- [ ] No memory issues

### Data Persistence
- [ ] Ads saved after refresh
- [ ] Page navigation preserves data
- [ ] Data persists across sessions
- [ ] Can clear data if needed

## 🔒 Security Tests

### Data
- [ ] No sensitive data exposed
- [ ] No console errors with personal info
- [ ] Forms validate input
- [ ] No XSS vulnerabilities visible

### Privacy
- [ ] No external tracking
- [ ] No ads or pop-ups
- [ ] No auto-filling of forms
- [ ] User data stays local

## 📊 Sample Data Tests

### Check Sample Ads
- [ ] iPhone listing loads
- [ ] Honda Civic loads
- [ ] Dell Laptop loads
- [ ] Apartment listing loads
- [ ] Job listing loads
- [ ] Dress listing loads
- [ ] Sofa listing loads
- [ ] Service listing loads

### Sample Ad Interactions
- [ ] Can view sample ad details
- [ ] Can click related listings
- [ ] Can search for sample items
- [ ] Can filter to find samples

## 🎨 Visual Tests

### Design
- [ ] Colors are consistent
- [ ] Layout is professional
- [ ] Typography is readable
- [ ] Spacing is balanced
- [ ] Icons display correctly

### User Experience
- [ ] Clear call-to-action buttons
- [ ] Intuitive navigation
- [ ] Helpful error messages
- [ ] Success confirmations

## ✅ Final Checklist

Before launching:
- [ ] All pages load without errors
- [ ] Navigation works throughout
- [ ] Forms submit successfully
- [ ] Data persists correctly
- [ ] Mobile view works properly
- [ ] No console errors
- [ ] All links are functional
- [ ] Images display correctly
- [ ] Performance is acceptable
- [ ] Security standards met

## 📝 Test Report Template

**Date:** _______________
**Tester:** _______________
**Browser:** _______________
**Device:** _______________

### Issues Found:
1. ___________________
2. ___________________
3. ___________________

### Fixed By: _______________
**Date:** _______________

---

## 🚀 If All Tests Pass

Your website is ready to:
1. ✅ Use personally
2. ✅ Share with others
3. ✅ Deploy on web hosting
4. ✅ Customize further
5. ✅ Scale up with more features

## 🆘 Troubleshooting

If tests fail:

**Issue**: Pages not loading
- [ ] Check if all files are in correct folders
- [ ] Verify file names match HTML links
- [ ] Check browser console for 404 errors

**Issue**: Ads not displaying
- [ ] Open console (F12)
- [ ] Check for JavaScript errors
- [ ] Verify localStorage has data
- [ ] Try refreshing page

**Issue**: Forms not submitting
- [ ] Check required fields are filled
- [ ] Verify JavaScript is enabled
- [ ] Check console for errors
- [ ] Try different browser

**Issue**: Mobile not responsive
- [ ] Check viewport meta tag exists
- [ ] Verify responsive.css is loaded
- [ ] Test on actual mobile device
- [ ] Check browser zoom level

---

**Congratulations!** Once all tests pass, your Ads Lanka Mart platform is ready to serve your community! 🎉
