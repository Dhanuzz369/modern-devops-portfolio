🚀 Modern DevOps Portfolio

A stunning, interactive portfolio website built with React, TypeScript, and cutting-edge animations. Features immersive 3D effects, smooth scroll animations, and a modern glassmorphism design.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.4.20-purple)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.4.15-cyan)

## ✨ Features

### 🎨 **Visual Excellence**
- **Lamp Effect Background** - Dynamic conic gradients with motion animations
- **3D Card Effects** - Interactive hover animations with depth
- **Glassmorphism Design** - Modern frosted glass aesthetics
- **Particle Systems** - Floating orbs and interactive elements
- **Smooth Scroll Animations** - GSAP-powered section transitions

### 🛠️ **Technical Highlights**
- **TypeScript** - Full type safety and developer experience
- **Motion/React** - Fluid animations and micro-interactions
- **GSAP ScrollTrigger** - Professional scroll-based animations
- **Responsive Design** - Optimized for all screen sizes
- **Performance Optimized** - Fast loading and smooth interactions

### 📱 **Interactive Components**
- **Typewriter Effect** - Dynamic text animation
- **Flip Words Animation** - Rotating job titles
- **Tech Stack Visualization** - Interactive skill badges
- **3D Globe** - Rotating contact visualization
- **Comet Cards** - Animated project showcases

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/devops-portfolio.git

# Navigate to project directory
cd devops-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see your portfolio in action!

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   │   ├── 3d-card.tsx  # 3D hover effects
│   │   ├── lamp.tsx     # Lamp background effect
│   │   ├── globe.tsx    # Interactive 3D globe
│   │   └── ...          # More UI components
│   ├── HeroSection.tsx  # Landing section
│   ├── AboutSection.tsx # About me section
│   ├── SkillsSection.tsx# Technical skills
│   └── ...              # Other sections
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
└── styles/              # Global styles
```

## 🎯 Customization Guide

### 1. **Personal Information**
Update your details in the respective components:

```typescript
// src/components/HeroSection.tsx
const flipWords = ['DevOps Engineer', 'Cloud Architect'];
const typewriterText = 'Your custom tagline here';

// Update social links
<a href="https://linkedin.com/in/yourprofile">
<a href="https://github.com/yourusername">
<a href="mailto:your.email@domain.com">
```

### 2. **Skills & Technologies**
Modify your tech stack in:

```typescript
// src/components/SkillsSection.tsx
const skills = [
  { name: 'AWS', level: 90 },
  { name: 'Docker', level: 85 },
  // Add your skills here
];
```

### 3. **Projects**
Add your projects in:

```typescript
// src/components/ProjectsSection.tsx
const projects = [
  {
    title: 'Your Project',
    description: 'Project description',
    tech: ['React', 'Node.js'],
    github: 'https://github.com/you/project',
    live: 'https://yourproject.com'
  }
];
```

### 4. **Color Scheme**
Customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    }
  }
}
```

## 🎨 Animation System

This portfolio uses a sophisticated animation system:

### **GSAP ScrollTrigger**
- Smooth section reveals
- Parallax effects
- Progress indicators

### **Motion/React**
- Component entrance animations
- Hover interactions
- Page transitions

### **CSS Animations**
- Typewriter effects
- Floating elements
- Gradient shifts

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run typecheck    # TypeScript checking
```

## 🚀 Deployment

### **Vercel (Recommended)**
```bash
npm install -g vercel
vercel --prod
```

### **Netlify**
```bash
npm run build
# Upload dist/ folder to Netlify
```

### **GitHub Pages**
```bash
npm run build
# Deploy dist/ folder to gh-pages branch
```

## Screenshots
<img width="1326" height="691" alt="Screenshot 2025-10-05 at 6 25 39 PM (2)" src="https://github.com/user-attachments/assets/afe84272-bf01-4b35-acf2-f94eedd487fc" />
<img width="1326" height="691" alt="Sc<img width="1407" height="734" alt="Screenshot 2025-10-05 at 6 26 03 PM (2)" src="https://github.com/user-attachments/assets/4a9428ba-3049-46ab-8c85-c18b73b92054" />
<img width="1408" height="739" alt="Screenshot 2025-10-05 at 6 26 12 PM (2)" src="https://github.com/user-attachments/assets/5f17b98a-eaf2-4a5f-85c6-fbf7fcbcd5d3" />
<img width="1425" height="738" alt="Screenshot 2025-10-05 at 6 26 20 PM (2)" src="https://github.com/user-attachments/assets/849070f4-89ae-40ae-b037-d1aeb8bf806a" />
<img width="1386" height="736" alt="Screenshot 2025-10-05 at 6 26 29 PM (2)" src="https://github.com/user-attachments/assets/371759fc-007d-4e99-a023-f0507bf6f738" />
<img width="1409" height="716" alt="Screenshot 2025-10-05 at 6 26 42 PM (2)" src="https://github.com/user-attachments/assets/68de8014-3ae9-433a-baeb-87ac626d9a10" />


## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, CSS3 |
| **Animations** | Motion/React, GSAP, CSS Animations |
| **3D Effects** | CSS 3D Transforms, WebGL |
| **Icons** | Lucide React, Custom SVGs |
| **Build** | Vite, ESBuild |

## 🎯 Performance Features

- ⚡ **Vite** - Lightning fast HMR
- 🎨 **CSS-in-JS** - Optimized styling
- 📦 **Code Splitting** - Lazy loaded components
- 🖼️ **Image Optimization** - WebP support
- 🚀 **Tree Shaking** - Minimal bundle size

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Motion/React** - For incredible animation capabilities
- **GSAP** - For professional scroll animations
- **Tailwind CSS** - For rapid UI development
- **Lucide** - For beautiful icons


---

⭐ **Star this repo if you found it helpful!**

Made with ❤️ and lots of ☕
