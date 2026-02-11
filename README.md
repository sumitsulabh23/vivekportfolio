# Vivek Kumar - Cybersecurity Portfolio Website

A professional, high-end portfolio website showcasing cybersecurity expertise with a modern dark theme, neon accents, and smooth animations.

## 🎨 Features

- **Dark Cybersecurity Theme**: Black/dark blue background with cyan and neon green accents
- **Matrix Rain Background**: Subtle animated matrix effect for authentic hacker aesthetic
- **Glitch Effects**: Animated name with glitch effect in hero section
- **Glassmorphism Cards**: Modern frosted glass effect on all content cards
- **Smooth Animations**: Scroll-triggered animations, floating particles, and interactive elements
- **Terminal-Style Timeline**: Experience section styled as a hacker terminal
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 📁 Project Structure

```
vivek-portfolio/
├── index.html          # Main HTML file
├── styles.css          # Complete CSS with design system
├── script.js           # JavaScript for interactivity
├── assets/             # Images and resources
│   ├── profile-placeholder.png
│   └── resume.pdf      # (Add your resume here)
└── README.md           # This file
```

## 🚀 Quick Start

### Local Development

1. **Clone or download** this repository
2. **Open `index.html`** in your web browser
3. That's it! No build process required.

For a local server (recommended):
```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 📝 Customization Guide

### 1. Add Your Resume

1. Save your resume as `resume.pdf`
2. Place it in the `assets/` folder
3. The download button will automatically work

### 2. Replace Profile Photo

1. Replace `assets/profile-placeholder.png` with your photo
2. Recommended size: 400x400px or larger (square)
3. Supported formats: PNG, JPG, WebP

### 3. Update Email Address

In `index.html`, find and replace:
```html
<a href="mailto:vivek@example.com">vivek@example.com</a>
```
With your actual email address.

### 4. Customize Projects

Edit the projects section in `index.html` (around line 200):
- Update project titles, descriptions, and technologies
- Add your actual GitHub repository links
- Modify the project icons (emojis)

### 5. Update Experience/Labs

Modify the timeline items in `index.html` (around line 280):
- Add your actual experience, certifications, or lab work
- Update dates, descriptions, and tags
- Add or remove timeline items as needed

### 6. Adjust Colors

In `styles.css`, modify the CSS custom properties:
```css
:root {
    --color-accent-cyan: #00f0ff;    /* Primary accent */
    --color-accent-green: #00ff41;   /* Secondary accent */
    --color-accent-purple: #b026ff;  /* Tertiary accent */
}
```

## 🌐 Deployment

### GitHub Pages

1. Create a new repository on GitHub
2. Push your code:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/vivek8630/portfolio.git
git push -u origin main
```
3. Go to repository Settings → Pages
4. Select `main` branch as source
5. Your site will be live at `https://vivek8630.github.io/portfolio/`

### Netlify

1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Your site is live instantly!

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts
4. Your site is deployed!

## 🎯 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔧 Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox, Animations
- **Vanilla JavaScript**: No frameworks or dependencies
- **Google Fonts**: Orbitron (headings), Inter (body)

## 🎨 Design Credits

- **Color Scheme**: Custom cybersecurity-inspired palette
- **Fonts**: Google Fonts (Orbitron, Inter)
- **Icons**: SVG inline icons
- **Animations**: Custom CSS keyframe animations

## 📄 License

This project is free to use for personal portfolios. Feel free to customize it to your needs!

## 🤝 Support

If you encounter any issues or have questions:
1. Check the browser console for errors
2. Ensure all files are in the correct locations
3. Verify your resume PDF is in the `assets/` folder

## 🌟 Tips for Maximum Impact

1. **Add Real Projects**: Replace placeholder projects with your actual work
2. **Include Certifications**: Add any security certifications to the experience section
3. **Update Regularly**: Keep your skills and projects current
4. **Professional Photo**: Use a high-quality, professional headshot
5. **Proofread**: Check all text for typos and accuracy
6. **Test Links**: Verify all external links work correctly
7. **Mobile Test**: Always test on actual mobile devices

---

**Built with passion for cybersecurity** 🔒

*Breaking systems to build better defenses.*
