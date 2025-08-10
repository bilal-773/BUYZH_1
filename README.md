# BUYZH - AI Solutions & Website Development

A sleek and modern website for BUYZH, showcasing AI automations, AI agents, and website development services. Built with React.js and GSAP for stunning animations.

## 🚀 Features

- **Modern Design**: Clean, minimalistic design with a dark theme
- **GSAP Animations**: Smooth scroll-triggered animations and interactive effects
- **Responsive Layout**: Fully responsive design that works on all devices
- **Interactive Elements**: Hover effects, parallax scrolling, and floating animations
- **Contact Form**: Functional contact form with validation
- **Performance Optimized**: Fast loading and smooth animations

## 🎨 Design Highlights

- **Color Scheme**: Modern dark theme with purple/blue gradient accents
- **Typography**: Inter font family for clean, professional look
- **Animations**: GSAP-powered animations including:
  - Scroll-triggered reveals
  - Floating elements
  - Parallax effects
  - Counter animations
  - Hover interactions

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **GSAP** - Animation library
- **CSS3** - Modern styling with gradients and backdrop filters
- **HTML5** - Semantic markup
- **JavaScript ES6+** - Modern JavaScript features

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd buyzh-website
   ```

2. **Install dependencies**
   ```bashnpm run build
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── Header.css
│   ├── Hero.js           # Hero section with animations
│   ├── Hero.css
│   ├── Services.js       # Services showcase
│   ├── Services.css
│   ├── About.js          # About section
│   ├── About.css
│   ├── Contact.js        # Contact form
│   ├── Contact.css
│   ├── Footer.js         # Footer with social links
│   └── Footer.css
├── App.js                # Main app component
├── App.css              # Global styles
├── index.js             # Entry point
└── index.css            # Base styles
```

## 🎯 Key Sections

### Hero Section
- Animated title and subtitle
- Floating background elements
- Call-to-action buttons
- Statistics counter

### Services Section
- Three main service cards (AI Automations, AI Agents, Website Development)
- Feature lists for each service
- Hover animations and effects

### About Section
- Company information
- Key features with icons
- Animated statistics
- Floating visual elements

### Contact Section
- Contact form with validation
- Company information
- Social media links

## 🎨 Customization

### Colors
The main color scheme uses CSS custom properties in `src/index.css`:
- Primary: `#6366f1` (Indigo)
- Secondary: `#8b5cf6` (Purple)
- Accent: `#ec4899` (Pink)

### Animations
GSAP animations are configured in each component. Key animation features:
- ScrollTrigger for scroll-based animations
- Stagger effects for multiple elements
- Hover interactions
- Parallax scrolling

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: 320px - 767px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

## 🔧 Configuration

### GSAP Configuration
GSAP is configured with ScrollTrigger plugin in `src/App.js`. You can modify animation settings in each component.

### Form Handling
The contact form in `src/components/Contact.js` includes basic validation. You'll need to add backend integration for form submission.

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support or questions, please contact:
- Email: hello@buyzh.com
- Website: https://buyzh.com

---

Built with ❤️ by BUYZH Team
