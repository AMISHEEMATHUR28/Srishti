# 🎬 Srishti Netflix Clone - Developer Guide

## Project Structure

The project has been reorganized with a professional, scalable structure:

```
monu-di/
├── src/
│   ├── pages/              # Page components (full pages)
│   │   ├── Splash.jsx      # Netflix intro page
│   │   ├── ProfileSelect.jsx
│   │   ├── Browse.jsx      # Main browsing page
│   │   ├── ShowPage.jsx    # Show details
│   │   └── Watch.jsx       # Video player
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── HeroBanner.jsx
│   │   └── Row.jsx         # Content rows with horizontal scroll
│   ├── hooks/              # Custom React hooks
│   │   └── useSound.js     # Audio generation for UI
│   ├── config/             # Configuration files
│   │   └── imageConfig.js  # Centralized image URL management
│   ├── data/               # Static data
│   │   ├── content.json    # All text content
│   │   └── mock.js         # Mock data (shows, seasons, episodes)
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
│   └── admin/
│       └── image-manager.html  # 🎯 Image management interface
└── package.json
```

## 🎯 How to Change Text Content

All text content is centralized in **`src/data/content.json`**

### Example: Change the splash screen title
```json
// Before
"splash": {
  "title": "NETFLIX",
  "clickToStart": "Click anywhere to start"
}

// After
"splash": {
  "title": "SRISHTI",
  "clickToStart": "Tap to watch the magic"
}
```

### Steps:
1. Open `src/data/content.json`
2. Find the section you want to edit (splash, navbar, heroBanner, etc.)
3. Change the text values
4. Save the file - the app will automatically hot-reload! ✨

### Available Text Sections:
- **profile**: Name and age
- **splash**: Title and click-to-start message
- **profileSelect**: Profile selection page text
- **navbar**: Navigation links
- **heroBanner**: Hero section text and show details
- **footer**: Footer text
- **rowTitles**: Section titles for content rows

---

## 🖼️ How to Change Images

### Option 1: Admin Panel (Easiest) ⭐
1. Go to: **http://localhost:5173/admin/image-manager.html**
2. You'll see a beautiful interface with all images
3. Paste new image URLs into the input fields
4. Image previews update instantly
5. Click **"💾 Save All Changes"**
6. Go back to your app and refresh - new images appear!

### Option 2: Direct Configuration File
Edit `src/config/imageConfig.js`:

```javascript
imageConfig = {
  profile: {
    avatar: "https://your-image-url.jpg"
  },
  heroImages: [
    "https://hero-image-1.jpg",
    "https://hero-image-2.jpg",
    // ... more images
  ],
  posters: [
    "https://poster-1.jpg",
    "https://poster-2.jpg",
    // ... more posters
  ]
}
```

### Option 3: Via Local Storage (Programmatic)
```javascript
// In browser console
const newConfig = {...imageConfig, profile: {avatar: "new-url.jpg"}};
localStorage.setItem("imageConfig", JSON.stringify(newConfig));
location.reload();
```

### Reset to Defaults
Click **"🔄 Reset to Defaults"** in the admin panel

---

## 📝 Testing URLs

The project comes with working image URLs from **Unsplash**. They won't expire, so you can keep them as-is for now.

### Finding Alternative Images
- [Unsplash](https://unsplash.com) - Free, high quality
- [Pexels](https://pexels.com) - Free photos
- [Pixabay](https://pixabay.com) - Free images
- [Cloudinary](https://cloudinary.com) - Free CDN with resizing

### Format Requirements
- Any standard image format: JPG, PNG, WebP
- Recommended sizes:
  - Hero images: 1920x1080 or wider
  - Poster images: 300x450 or similar
  - Avatar: 400x400 square

---

## 🔧 How the System Works

### Image Management Flow
```
imageConfig.js 
  ↓
(Loads from localStorage if available)
  ↓
Components import imageConfig
  ↓
Display images from centralized config
  ↓
Admin panel updates localStorage
  ↓
Components automatically re-render with new images
```

### Text Management Flow
```
content.json
  ↓
Import in components
  ↓
Display text from centralized content
  ↓
Edit content.json
  ↓
Hot reload - components automatically update
```

---

## 🚀 Development Workflow

### Running the App
```bash
npm run dev
```
Server runs at **http://localhost:5173/**

### Image Manager Panel
Open in browser: **http://localhost:5173/admin/image-manager.html**

### Building for Production
```bash
npm run build
```
Outputs to `dist/` folder

### Linting
```bash
npm run lint
```

---

## 📚 Making Common Changes

### Change a button text
1. Open `src/data/content.json`
2. Find the section (e.g., `heroBanner`)
3. Update `"playButtonText": "New Text"`

### Change a hero banner image
1. Go to **http://localhost:5173/admin/image-manager.html**
2. Scroll to "🎬 Hero Images"
3. Change the first hero image URL
4. Click "Save" and refresh app

### Add more content sections
1. Edit `src/data/content.json` - add new object
2. Import in your component: `import content from '../data/content.json'`
3. Use: `{content.yourNewSection.property}`

### Update mock data (shows, seasons, episodes)
Edit `src/data/mock.js` - contains all show information

---

## ⚠️ Important Notes

1. **Images are external URLs** - They must be publicly accessible
2. **localStorage persists changes** - Changes save to browser storage
3. **Hot reload works** - Edit `content.json` and watch changes appear instantly
4. **No database needed** - Everything is static for now
5. **Reset option available** - Always have "Reset to Defaults" to go back

---

## 🎨 Customization Tips

### Change Netflix Red Color
Edit `src/App.css`:
```css
:root {
  --netflix-red: #e50914;  /* Change this hex color */
}
```

### Change Fonts
Edit `src/App.css`:
```css
body {
  font-family: "Your Font", sans-serif;  /* Change font here */
}
```

### Add New Pages
1. Create file: `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`:
```jsx
<Route path="/newpage" element={<NewPage />} />
```

---

## 🐛 Troubleshooting

**Images not showing?**
- Check URL is publicly accessible
- Open URL in browser to verify
- Try different image source

**Changes not appearing?**
- Hard refresh browser (Ctrl+Shift+R)
- Check console for errors
- Restart dev server

**Admin panel not loading?**
- Make sure dev server is running
- Go to: http://localhost:5173/admin/image-manager.html
- Check browser console for errors

**Styles not applying?**
- Clear browser cache
- Hard refresh
- Restart dev server

---

## 📞 Quick Reference

| Task | Where | How |
|------|-------|-----|
| Change text | `src/data/content.json` | Edit JSON values |
| Change images | `http://localhost:5173/admin/image-manager.html` | Use form interface |
| Change show data | `src/data/mock.js` | Edit JavaScript objects |
| Change colors | `src/App.css` | Edit CSS variables |
| Add new page | Create `src/pages/` file | Import in `App.jsx` |
| Add component | Create in `src/components/` | Import where needed |

---

## 🎉 You're All Set!

The project is now:
- ✅ Properly structured
- ✅ Easy to update content from one place
- ✅ Image management system ready
- ✅ Centralized text management
- ✅ Developer-friendly

Happy coding! 🚀
