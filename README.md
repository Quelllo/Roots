# Roots

A modern, visually dynamic website inspired by fold7.com's design philosophy.

**A complete, production-ready creative studio website featuring:**
- 🎨 Full-width hero with animated backgrounds
- 💼 Three-column services section with scroll animations
- 👥 Split-screen about section with team member bios
- 🖼️ Portfolio grid with hover effects and case studies
- 📧 Contact form with map integration
- 🦶 Comprehensive footer with navigation
- ♿ Full accessibility compliance (WCAG 2.1 AA)
- 🔍 SEO optimized with Open Graph support

## Design Reference

**fold7.com is the primary reference for design and UX**—this site emulates its:
- High-impact visuals
- Minimalist navigation
- Modular grids
- Storytelling approach
- Bold headlines
- Smooth page transitions

## Brand Colors

- **Deep Purple**: `#5d3a5d` - Primary brand color
- **Light Grey**: `#eaeaea` - Background color
- **Accent Yellow**: `#fff56e` - Call-to-action highlights

## Typography

- **Headings**: Inter (bold modern sans-serif)
- **Body**: Source Sans 3 (complementary sans-serif)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

4. Preview production build:
   ```bash
   npm run preview
   ```

## Project Structure

```
Roots/
├── index.html          # Main landing page
├── case-study-1.html   # Bloom Co case study
├── case-study-2.html   # Tech Summit 2024 case study
├── case-study-3.html   # Urban Roots case study
├── case-study-4.html   # Nova App case study
├── public/             # Static assets
│   ├── favicon.svg     # Vector favicon
│   ├── site.webmanifest # PWA manifest
│   ├── robots.txt      # SEO robots file
│   └── og-image.jpg    # (add your Open Graph image)
├── src/
│   ├── style.css       # Tailwind + custom styles
│   └── main.js         # Interactive features
├── package.json
├── tailwind.config.js  # Custom theme configuration
├── postcss.config.js
├── vite.config.js
├── .gitignore
└── README.md
```

## About Section

The "We Are Roots" section showcases company culture and team:

### Split-Screen Layout
- **Left side**: Full-height team/office image (placeholder ready for your photo)
- **Right side**: Mission statement, story, and culture narrative
- **Responsive**: Stacks vertically on mobile, side-by-side on desktop
- **Visual overlay**: Decorative grid pattern on image

### Values Section
- **Three-column grid**: Purpose Over Polish, Collaboration at Core, Bold Never Boring
- **Emoji icons**: Visual markers for each value
- **White cards**: Pop against light grey background

### Team Member Bios
- **Card-styled layout**: 4-column grid on desktop, responsive down to single column
- **Photo placeholders**: Ready for team headshots (with SVG fallbacks)
- **Hover effects**: Cards lift up with shadow enhancement, photos zoom in
- **Color transitions**: Background gradient shifts from light to deep purple on hover
- **Each card includes**: Name, role (accent yellow), and bio

### Creative Philosophy
The narrative emphasizes:
- **Culture-first thinking**: "When our team thrives, our work speaks for itself"
- **Relationship-driven**: Great work starts with great relationships
- **Design as communication**: Not decoration, but purposeful storytelling

## Services Section

The "What We Do" section features three service columns:

- **Three-column responsive layout**: UI/UX Design, Motion Graphics, Graphic Design
- **Animated icons**: Custom SVG icons that rotate and scale on hover
- **Staggered entrance**: Cards fade and slide up with 200ms delays between each
- **Interactive cards**: Lift up on hover with shadow enhancement
- **"Our Process" button**: Deep purple with accent yellow hover state
- **Scroll-triggered animations**: Cards animate in when scrolled into view

## Portfolio Section

The Work section features a fold7-inspired portfolio grid with:

- **Large visual tiles** in varying sizes (large, medium, wide)
- **Hover effects**: Smooth zoom (1.08x scale) on portfolio images
- **Deep purple overlay** that fades in on hover with project details
- **Responsive grid** that adapts from mobile to desktop
- **Smooth transitions** using cubic-bezier easing

### Case Study Pages

Each project has a detailed case study page including:

1. **Hero Section**: Full-width colored background with project title
2. **Brief**: Client info, industry, year, and project overview
3. **Process**: Step-by-step breakdown with numbered sections
4. **Visuals**: Placeholder sections for project images/videos
5. **Results**: Key metrics and outcomes with statistics
6. **Navigation**: Previous/Next project links

## Contact Section

The "Let's Grow Something Great" section features a comprehensive contact experience:

### Centered Form (fold7-inspired)
- **Minimalist inputs**: Name, email, and message fields
- **White/light background fields** on deep purple section
- **Accent yellow submit button** with hover effects:
  - Transforms to white background
  - Lifts up and scales
  - Arrow icon slides right
- **Focus states**: Accent yellow border highlights active field
- **Form validation**: Client-side validation with success feedback

### Contact Information
- **Email, Phone, Address** with icon markers
- **Hover effects**: Links change to accent yellow
- **Clean typography**: Easy-to-read layout

### Social Media Icons
Five social platforms with interactive hover states:
- Instagram, LinkedIn, Twitter/X, Dribbble, Behance
- **Hover animation**: Icons lift up and rotate 5°
- **Color transition**: White/transparent → Accent yellow background

### Optional Embedded Map
- **Map container** ready for Google Maps embed
- **Placeholder graphic** until real map is added
- **Responsive aspect ratio** maintains proper sizing

### Styling Details
- **Deep purple background** (#5d3a5d) for entire section
- **Light/white form fields** for maximum contrast
- **Accent yellow submit button** for high visibility
- **Smooth transitions** on all interactive elements

## Footer Section

The footer provides comprehensive site navigation and connection points:

### Layout
- **Four-column grid** on desktop (Brand, Navigate, Services, Connect)
- **Responsive stacking** on mobile devices
- **Deep purple background** (#5d3a5d) matching brand
- **Border separator** between main content and bottom bar

### Content Sections
1. **Brand Column**:
   - Large ROOTS logo
   - Mission statement
   - "Start a Project" CTA with arrow animation

2. **Navigation Links**:
   - About Us, Our Work, Process, Contact
   - Hover transitions to accent yellow

3. **Services Links**:
   - Quick links to service offerings
   - Accent yellow section headers

4. **Connect Section**:
   - Email and phone with hover effects
   - Five social media icons with lift animations
   - Consistent styling with contact section icons

### Footer Bottom
- Copyright notice with current year
- fold7.com attribution
- Privacy Policy and Terms links
- Responsive flex layout

### Interactions
- **Link hovers**: Smooth transition to accent yellow
- **Social icon hovers**: Lift up 3px with background color change
- **Focus states**: Accessible keyboard navigation with yellow outlines
- **Smooth transitions**: 300ms cubic-bezier easing

## Features

### Design & Layout
- ✨ Modular, grid-based layouts
- 🎨 Custom Tailwind theme with brand colors
- 📱 Fully responsive design
- ⚡ Smooth page transitions and animations
- 🎯 fold7-inspired visual storytelling
- 🚀 Fast development with Vite

### Sections
- 🦸 Full-width hero with animated background
- 👥 Split-screen About section with team/office imagery
- 🎴 Team member bio cards with photo placeholders
- 💡 Company values section with culture narrative
- 💼 Three-column services section with animated icons
- 🎭 Scroll-triggered staggered entrance animations
- 🖼️ Portfolio grid with hover zoom effects
- 📄 Detailed case study pages (brief, process, visuals, results)
- 🎨 Deep purple overlays on project hover
- 🔄 Smooth fade transitions throughout
- 📧 Contact form with minimal fold7-style inputs
- 🗺️ Contact info, social icons, and optional map embed
- 🎯 Engaging CTA buttons with hover transformations
- ✅ Form validation and success feedback
- 🦶 Comprehensive footer with navigation and social links

### Accessibility (WCAG 2.1 AA Compliant)
- ♿ Skip to main content link for keyboard navigation
- 🏷️ Proper semantic HTML5 structure
- 🎯 Descriptive ARIA labels on all interactive elements
- 📝 Alt text ready for all images
- 🔍 Focus-visible styles for keyboard users
- 🎨 High contrast color combinations
- 📱 Responsive and mobile-friendly
- ⚡ Respects prefers-reduced-motion settings

### SEO Optimization
- 🔍 Comprehensive meta tags (title, description, keywords)
- 📱 Open Graph tags for social sharing
- 🐦 Twitter Card tags
- 🌐 Canonical URLs
- 🤖 robots.txt included
- 🗺️ Sitemap-ready structure
- 📊 Semantic HTML for better crawling
- ⚡ Performance optimized
- 🎨 Theme color for browsers
- 📱 PWA-ready with manifest.json

### Performance & UX
- ⚡ Vite for lightning-fast development
- 🎭 Smooth microinteractions throughout
- 🖱️ Hover states on all interactive elements
- 📲 Touch-friendly mobile interactions
- 🔄 Loading states and feedback
- 🎨 CSS-based animations (performant)
- 📦 Optimized asset loading

## Design Philosophy

Every element is crafted to be bold, purposeful, and rooted in clear visual hierarchy. The minimalist navigation and modular sections create a seamless user experience while maintaining high visual impact.

## 🎭 Microinteractions & Transitions

The site features smooth, professional microinteractions throughout:

### Navigation
- **Navbar**: Background shadow appears on scroll
- **Mobile menu**: Fade in/out with backdrop
- **Links**: Color transitions (300ms) to deep purple/accent yellow

### Hero Section
- **Background**: Animated gradient (15s infinite)
- **Floating shapes**: Organic movement (20-25s cycles)
- **Text entrance**: Staggered fade + slide up animations
- **CTA button**: Lift, scale, color invert on hover (400ms)

### Services Section
- **Cards**: Scroll-triggered fade + slide up (staggered 0/200/400ms delays)
- **Icon containers**: Rotate 5° and scale on hover
- **Icons**: Color transition white ↔ deep purple
- **Cards**: Lift 8px with shadow enhancement

### Portfolio Grid
- **Images**: Zoom to 1.08x on hover (600ms)
- **Overlay**: Deep purple gradient fades in (500ms)
- **Content**: Slides up 30px on hover
- **Arrows**: Translate right on hover

### Team Cards
- **Cards**: Lift 8px with shadow (400ms)
- **Photos**: Zoom 1.1x + gradient color shift
- **Background**: Light purple → deep purple transition

### Contact Form
- **Inputs**: Yellow border on focus with shadow
- **Submit button**: Lift, scale, color invert (white bg on hover)
- **Success**: Green background with checkmark animation

### Footer
- **Links**: Smooth color transitions to accent yellow
- **Social icons**: Lift 3px with background color change
- **All transitions**: Professional 300ms easing

### Global Transitions
- **Page load**: Fade in animation
- **Scroll animations**: Intersection Observer triggers
- **Smooth scrolling**: Native CSS scroll-behavior
- **Reduced motion**: Respects user preferences

All transitions use `cubic-bezier(0.4, 0, 0.2, 1)` for premium feel.

## 📝 Customization Tips

### Adding Portfolio Images
Replace the placeholder `<div>` elements with actual images:

```html
<!-- Replace this: -->
<div class="bg-gradient-to-br from-deep-purple to-deep-purple/60 w-full h-full">
  ...
</div>

<!-- With this: -->
<img src="/assets/your-project.jpg" alt="Project Name">
```

### Adding Team Photos
To add actual team member photos, replace the placeholder in each team card:

```html
<!-- Replace this: -->
<div class="team-photo-placeholder">
  <svg class="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
    ...
  </svg>
</div>

<!-- With this: -->
<img src="/assets/team/member-name.jpg" alt="Team Member Name">
```

### Adding Team/Office Image
For the split-screen About section, uncomment and add your team photo:

```html
<!-- Uncomment and update in index.html: -->
<img src="/assets/team-office.jpg" alt="Roots Team" class="w-full h-full object-cover">
```

### Setting Up the Contact Form
The form currently logs to console for demo purposes. To connect to your backend:

1. **Update the form action** in `src/main.js`:
   - Replace the console.log with your API endpoint
   - Uncomment the fetch example provided
   - Update the URL to your contact form handler

2. **Update contact information** in `index.html`:
   - Replace email: `hello@roots.com`
   - Replace phone: `+1 (555) 123-4567`
   - Replace address with your actual location
   - Update social media links

### Adding Google Maps
To embed a real map:

1. Get your Google Maps embed URL from [Google Maps](https://www.google.com/maps)
2. Uncomment the iframe code in the Contact section
3. Replace `YOUR_EMBED_URL` with your actual embed URL

```html
<iframe 
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL" 
  width="100%" 
  height="100%" 
  style="border:0;" 
  allowfullscreen="" 
  loading="lazy">
</iframe>
```

All transitions are smooth, responsive, and work automatically with your images! ✨

## 🎨 Branding Assets

### Favicon Setup
The project includes a basic SVG favicon in `public/favicon.svg`. To create a complete favicon set:

1. **Create your logo** in a square format (recommended 512x512px)
2. **Generate favicons** using a tool like [RealFaviconGenerator](https://realfavicongenerator.net/)
3. **Replace files** in the `public/` directory:
   - `favicon.svg` - Vector favicon
   - `favicon-16x16.png` - Small size
   - `favicon-32x32.png` - Medium size
   - `apple-touch-icon.png` - iOS home screen (180x180)
   - `favicon-192x192.png` - Android (192x192)
   - `favicon-512x512.png` - Android (512x512)

### Open Graph Image
Create a compelling social sharing image:

1. **Dimensions**: 1200x630px (Facebook/LinkedIn standard)
2. **Content**: Feature your logo, tagline, and key visual
3. **Save as**: `public/og-image.jpg`
4. **Update URL** in meta tags (replace `https://roots.com/` with your domain)

The current meta tags reference `og-image.jpg` - create this file for optimal social sharing.

## 🚀 Deployment Checklist

Before going live, update these items:

### Content
- [ ] Replace all placeholder images with real photos
- [ ] Update team member bios and photos
- [ ] Add actual project case studies
- [ ] Update contact information (email, phone, address)
- [ ] Update social media links

### SEO
- [ ] Update domain in all meta tags
- [ ] Create and upload Open Graph image
- [ ] Generate and upload favicon files
- [ ] Create sitemap.xml
- [ ] Submit to Google Search Console
- [ ] Set up Google Analytics (if needed)

### Forms & Integrations
- [ ] Connect contact form to backend/service
- [ ] Test form submissions
- [ ] Add Google Maps embed (optional)
- [ ] Set up email notifications
- [ ] Add spam protection (reCAPTCHA, etc.)

### Testing
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices (iOS, Android)
- [ ] Test keyboard navigation
- [ ] Test with screen reader
- [ ] Run Lighthouse audit
- [ ] Test all links and CTAs
- [ ] Verify loading performance

## 📊 Performance Tips

- **Images**: Compress all images before upload (use WebP format when possible)
- **Fonts**: Google Fonts are loaded with `display=swap` for better performance
- **CSS**: Tailwind automatically purges unused styles in production
- **JavaScript**: Vite handles code splitting and optimization
- **Hosting**: Deploy to Vercel, Netlify, or similar for optimal performance

## ♿ Accessibility Notes

This site is built with accessibility in mind:

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Screen Readers**: Proper ARIA labels and semantic HTML
- **Color Contrast**: Meets WCAG AA standards
- **Motion**: Respects `prefers-reduced-motion` settings
- **Focus States**: Clear focus indicators for keyboard users

To test accessibility:
- Use [WAVE](https://wave.webaim.org/) browser extension
- Test with keyboard only (Tab, Enter, Escape keys)
- Use a screen reader (NVDA, JAWS, or VoiceOver)
- Check color contrast with browser DevTools

