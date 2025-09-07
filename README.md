# 🚀 Modern Personal Portfolio

A stunning, responsive personal portfolio website built with **Next.js**, **Tailwind CSS**, and **Framer Motion**. Features dark mode, smooth animations, and a modern design that showcases your skills and projects.

![Portfolio Preview](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Modern+Portfolio+Preview)

## ✨ Features

- 🎨 **Modern Design** - Clean, professional layout with gradient accents
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Fully Responsive** - Optimized for all device sizes
- ⚡ **Smooth Animations** - Powered by Framer Motion
- 🎯 **SEO Optimized** - Built with Next.js for better performance
- 🚀 **Fast Loading** - Optimized images and code splitting
- 📧 **Contact Form** - Easy-to-use contact form with mailto integration
- 🎨 **Customizable** - Easy to modify colors, content, and styling

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Font**: Inter (Google Fonts)
- **Deployment**: Vercel (recommended)

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download this repository**
   ```bash
   # If you downloaded the zip file, extract it first
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see your portfolio!

## 🎨 Customization Guide

### 1. Personal Information

Edit the configuration section at the top of `pages/index.js`:

```javascript
// ---------- CONFIG - Edit these values ----------
const YOUR_NAME = 'Your Name'
const TAGLINE = 'Data Analyst • Java Developer • Problem Solver'
const SHORT_DESC = "I build data-driven solutions and elegant web apps..."
const resumeLink = 'https://drive.google.com/your-resume-link'
const githubLink = 'https://github.com/your-username'
const linkedinLink = 'https://www.linkedin.com/in/your-profile'
const email = 'your.email@example.com'
```

### 2. Projects Section

Update the `PROJECTS` array in `pages/index.js`:

```javascript
const PROJECTS = [
  {
    title: 'Your Project Name',
    desc: 'Project description...',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/your-username/project',
    demo: 'https://your-project-demo.com',
    image: '/api/placeholder/400/250'
  },
  // Add more projects...
]
```

### 3. Work Experience

Update the `INTERNSHIPS` array:

```javascript
const INTERNSHIPS = [
  {
    company: 'Company Name',
    role: 'Your Role',
    duration: 'Jan 2023 - Dec 2023',
    desc: 'Description of your work...',
    logo: '/api/placeholder/64/64'
  },
  // Add more experiences...
]
```

### 4. Skills

Modify the `SKILLS` array:

```javascript
const SKILLS = [
  { name: 'Python', level: 90, icon: '🐍' },
  { name: 'JavaScript', level: 85, icon: '⚡' },
  // Add more skills...
]
```

### 5. Education

Update the `EDUCATION` array:

```javascript
const EDUCATION = [
  {
    degree: 'Your Degree',
    school: 'Your University',
    year: '2019 - 2023',
    gpa: '3.8/4.0'
  },
  // Add more education entries...
]
```

### 6. Profile Photo

To add your profile photo:

1. Place your photo in the `public` folder (e.g., `public/profile.jpg`)
2. Replace the avatar placeholder in the Hero section:

```javascript
// Replace this line in the Hero section:
<div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center text-6xl">
  👨‍💻
</div>

// With this:
<Image
  src="/profile.jpg"
  alt="Your Name"
  width={320}
  height={320}
  className="w-full h-full rounded-full object-cover"
/>
```

Don't forget to import Image from Next.js:
```javascript
import Image from 'next/image'
```

### 7. Colors and Styling

The portfolio uses a blue-purple gradient theme. To change colors:

1. **Primary Colors**: Edit the gradient classes in `styles/globals.css`
2. **Accent Colors**: Update the color values in the components
3. **Dark Mode**: Colors are automatically handled by Tailwind's dark mode

### 8. Resume Integration

To link your resume:

1. Upload your resume to Google Drive
2. Right-click on the file → Share → Anyone with the link can view
3. Copy the sharing link and paste it in the `resumeLink` variable

## 📁 Project Structure

```
portfolio/
├── pages/
│   ├── _app.js          # App configuration
│   └── index.js         # Main portfolio page
├── styles/
│   └── globals.css      # Global styles and Tailwind imports
├── public/              # Static assets
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── next.config.js       # Next.js configuration
└── README.md           # This file
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/portfolio.git
   git push -u origin main
   ```

2. **Deploy with Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect Next.js and deploy!

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `out` folder (if using static export)
   - Or connect your GitHub repository

### Deploy to Other Platforms

- **GitHub Pages**: Use `next export` for static hosting
- **AWS S3**: Upload the built files
- **DigitalOcean**: Use their App Platform

## 🎯 Performance Optimization

The portfolio is already optimized for performance:

- ✅ **Image Optimization**: Uses Next.js Image component
- ✅ **Code Splitting**: Automatic with Next.js
- ✅ **CSS Optimization**: Tailwind CSS purges unused styles
- ✅ **Lazy Loading**: Images and components load on demand
- ✅ **SEO**: Meta tags and structured data ready

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill the process using port 3000
   npx kill-port 3000
   # Then run again
   npm run dev
   ```

2. **Module not found errors**
   ```bash
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Build errors**
   ```bash
   # Check for TypeScript errors
   npm run lint
   ```

### Getting Help

- Check the [Next.js documentation](https://nextjs.org/docs)
- Check the [Tailwind CSS documentation](https://tailwindcss.com/docs)
- Check the [Framer Motion documentation](https://www.framer.com/motion/)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Heroicons](https://heroicons.com/) for beautiful icons

---

**Made with ❤️ by [Your Name]**

⭐ Star this repository if you found it helpful!

