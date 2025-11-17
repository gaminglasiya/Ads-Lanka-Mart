# Ads Lanka Mart - Free Classifieds Platform

A complete, free classifieds website similar to ikman.lk built with 100% free and open-source technologies.

## Features

✅ **Browse Ads** - Browse all listings with advanced filtering
✅ **Post Ads** - Post your ads completely free (no registration needed)
✅ **Search** - Full-text search across all ads
✅ **Categories** - 8 main categories (Vehicles, Phones, Electronics, Property, Jobs, Fashion, Furniture, Services)
✅ **Filters** - Filter by category, price, location, and condition
✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
✅ **My Ads** - Manage your posted ads (view, edit, delete, mark as sold)
✅ **Contact** - Contact page for user inquiries
✅ **No Backend Required** - Uses browser localStorage for data storage

## File Structure

```
Ads Lanka Mart/
├── index.html              # Home page
├── browse.html             # Browse/search ads page
├── post-ad.html            # Post new ad form
├── ad-detail.html          # Individual ad detail page
├── my-ads.html             # User's posted ads management
├── contact.html            # Contact us page
├── css/
│   ├── style.css          # Main stylesheet
│   └── responsive.css     # Responsive design rules
├── js/
│   ├── db.js              # Database management (localStorage)
│   ├── main.js            # Home page functionality
│   ├── browse.js          # Browse page functionality
│   ├── post-ad.js         # Post ad functionality
│   ├── ad-detail.js       # Ad detail page functionality
│   ├── my-ads.js          # My ads page functionality
│   └── contact.js         # Contact form functionality
└── README.md              # This file
```

## How to Use

### 1. **Running the Website**

The website is completely static and requires no server setup. Simply:

**Option A: Open directly in browser**
- Extract the folder to your desired location
- Navigate to the folder in File Explorer
- Double-click `index.html` to open in your default browser

**Option B: Use a local server (recommended)**
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

### 2. **Features Walkthrough**

#### Browse Ads
- Go to "Browse Ads" page
- Use filters on the left sidebar to narrow down results
- Filter by category, price range, location, and condition
- Click on any listing to view details
- Sort by latest, price low-to-high, or price high-to-low

#### Post an Ad
- Click "Post Your Ad Free" button
- Fill in your contact information (name, phone, email)
- Select category and location
- Add title, description, price, and condition
- Upload up to 5 photos (emoji symbols in demo)
- Click "Post Your Ad For Free"
- Your ad will appear in listings immediately

#### View Ads
- Click on any listing to see full details
- View high-quality images
- See seller contact information
- Call or message seller directly
- View related ads in same category

#### Manage Your Ads
- Go to "My Ads" page
- View all your posted ads
- Switch between Active, Sold, and Draft tabs
- Edit or delete ads
- Mark ads as sold when you've completed the transaction

## Data Storage

The website uses **browser localStorage** to store all ads locally. This means:

✅ **No server needed** - Data stored in your browser
✅ **Completely free** - No hosting costs
✅ **No registration** - Anyone can post ads
✅ **Privacy** - All data stays on your device/browser

### Clearing Data
To reset and start fresh:
1. Open browser Developer Tools (F12)
2. Go to Application > Local Storage
3. Find and delete "adsLankaMart_ads" key

Or use browser storage settings to clear website data.

## Customization

### Change Website Name
1. Open `index.html` and other HTML files
2. Replace "Ads Lanka Mart" with your site name
3. Replace "🏪" emoji with your preferred icon

### Change Colors
Edit `css/style.css`:
- Primary color: `#e74c3c` (red)
- Secondary color: `#667eea` (purple)
- Replace these hex codes with your preferred colors

### Add/Remove Categories
1. Edit the categories in HTML files (browse.html, post-ad.html)
2. Update the category filter options
3. Categories available: vehicles, phones, electronics, property, jobs, fashion, furniture, services

### Modify Districts
Edit the location options in HTML files to match your regions:
- Current: Colombo, Gampaha, Kandy, Jaffna, Matara, Galle, Anuradhapura, Kegalle, Kalutara
- Add your preferred districts as needed

## Sample Data

The website comes with 8 sample ads to demonstrate features:
- iPhone 13 Pro (Phones category)
- Honda Civic 2018 (Vehicles category)
- Dell Laptop (Electronics category)
- Apartment for Rent (Property category)
- Software Developer Job (Jobs category)
- Designer Dress (Fashion category)
- Wooden Sofa Set (Furniture category)
- Painting Services (Services category)

These sample ads can be edited, deleted, or supplemented with new ads.

## Features Included

### Home Page
- Hero section with search bar
- Popular categories grid
- Featured listings (most viewed)
- How it works section
- Call-to-action buttons
- Footer with links

### Browse Page
- Advanced filtering (category, price, location, condition)
- Full-text search
- Sorting options (latest, price)
- Grid view of listings
- Responsive pagination-ready design

### Post Ad Page
- Multi-step form
- Contact information collection
- Ad details form
- Image upload preview
- Form validation
- Success/error messages

### Ad Detail Page
- Large image gallery with thumbnails
- Complete ad information
- Seller contact details
- Related ads suggestion
- Safety tips
- Report ad functionality

### My Ads Page
- Tabbed interface (Active, Sold, Drafts)
- Ad management (view, edit, delete)
- Mark as sold functionality
- Edit capabilities (extensible)

### Contact Page
- Contact form
- Contact information display
- Working hours
- Multiple ways to reach support

## Browser Compatibility

✅ Chrome/Chromium (Recommended)
✅ Firefox
✅ Safari
✅ Edge
✅ Opera
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Mobile Responsive

The website is fully responsive and works great on:
- 📱 Mobile phones (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktops (1024px and up)
- 🖥️ Large screens

## Installation on Web Server

To host this website on a web server (optional):

1. Upload all files to your web hosting server
2. Ensure index.html is in the root directory
3. Keep folder structure intact (css/, js/ folders)
4. Access via your domain

No database or backend setup required!

## Privacy & Safety

Important notes:
- All data is stored locally in the user's browser
- Clearing browser data will remove all ads
- No user information is collected or transmitted
- Users must agree to safety guidelines when posting

## Performance

- **Lightweight**: ~50KB total size (HTML+CSS+JS)
- **Fast**: No external dependencies
- **Efficient**: Local storage queries are instant
- **Offline capable**: Works without internet after initial load

## Future Enhancement Ideas

- User authentication
- Backend database integration
- Email notifications
- SMS alerts
- Payment integration
- Admin panel
- Spam/abuse reporting system
- Advanced analytics
- Social media sharing
- Dark mode theme
- Multi-language support

## Support

For issues or suggestions:
1. Check browser console (F12) for any errors
2. Clear browser cache and try again
3. Ensure JavaScript is enabled
4. Try a different browser
5. Check that all files are in correct folders

## License

This website is 100% free and open-source. You can:
- Use it personally or commercially
- Modify and customize it
- Deploy it anywhere
- Redistribute it
- No attribution required

## Credits

Built with:
- HTML5
- CSS3 (with Grid & Flexbox)
- Vanilla JavaScript (No frameworks!)
- Browser localStorage API

## Getting Started Quickly

1. ✅ Download/Extract all files
2. ✅ Open `index.html` in browser
3. ✅ Click "Browse Ads" to see sample listings
4. ✅ Click "Post Your Ad Free" to create new ads
5. ✅ Click "My Ads" to manage your postings
6. ✅ Share the website URL with others

---

**Ads Lanka Mart** - Your Free Classifieds Platform | Made with ❤️ for the Sri Lankan community
