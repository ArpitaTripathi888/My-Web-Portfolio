# 🚀 Data Engineering Portfolio Website

A modern, responsive portfolio website designed specifically for data engineering professionals. This portfolio showcases your projects, skills, and experience with a clean, professional design and interactive features.

## ✨ Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Project Modals**: Detailed project descriptions with technologies and results
- **Contact Form**: Working contact form with validation
- **Smooth Scrolling**: Enhanced navigation experience
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Social Media Links**: Easy integration with your professional profiles
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Loading**: Optimized performance and minimal dependencies

## 🛠️ Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Typography (Inter)

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── README.md           # This file
└── assets/             # Images and other assets
    └── images/
        ├── profile.jpg
        └── projects/
```

## 🚀 Quick Start

1. **Clone or Download** this repository
2. **Customize** the content (see customization guide below)
3. **Add your images** to the assets folder
4. **Deploy** to your preferred hosting platform

## 🎨 Customization Guide

### 1. Personal Information

Edit the following sections in `index.html`:

#### Hero Section
```html
<h1 class="hero-title">
    Hi, I'm <span class="highlight">Your Name</span>
</h1>
<h2 class="hero-subtitle">Data Engineer</h2>
<p class="hero-description">
    Your personal description here...
</p>
```

#### Navigation Logo
```html
<div class="nav-logo">
    <a href="#home">YourName</a>
</div>
```

#### Contact Information
```html
<div class="contact-item">
    <i class="fas fa-envelope"></i>
    <span>your.email@example.com</span>
</div>
```

### 2. Social Media Links

Update the social media links in the hero section:

```html
<div class="social-links">
    <a href="https://github.com/yourusername" target="_blank">
        <i class="fab fa-github"></i>
    </a>
    <a href="https://linkedin.com/in/yourprofile" target="_blank">
        <i class="fab fa-linkedin"></i>
    </a>
    <a href="mailto:your.email@example.com">
        <i class="fas fa-envelope"></i>
    </a>
</div>
```

### 3. Skills Section

Customize your technical skills by editing the skill categories:

```html
<div class="skill-category">
    <h3>Programming Languages</h3>
    <div class="skill-list">
        <span class="skill-tag">Python</span>
        <span class="skill-tag">SQL</span>
        <!-- Add more skills -->
    </div>
</div>
```

### 4. Projects Section

#### Project Cards
Update project information in the HTML:

```html
<div class="project-card" data-project="1">
    <div class="project-image">
        <img src="path/to/your/image.jpg" alt="Project Name">
    </div>
    <div class="project-content">
        <h3>Your Project Name</h3>
        <p>Project description...</p>
        <div class="project-tech">
            <span>Python</span>
            <span>Kafka</span>
        </div>
    </div>
</div>
```

#### Project Details
Update project data in `script.js`:

```javascript
const projectData = {
    1: {
        title: 'Your Project Title',
        description: 'Detailed project description...',
        challenge: 'What problem did you solve?',
        solution: 'How did you solve it?',
        results: [
            'Quantified result 1',
            'Quantified result 2'
        ],
        technologies: ['Tech1', 'Tech2'],
        github: 'https://github.com/yourusername/project',
        demo: 'https://your-demo-link.com'
    }
};
```

### 5. Experience/Timeline

Update your work experience and education:

```html
<div class="timeline-item">
    <div class="timeline-dot"></div>
    <div class="timeline-content">
        <h3>Your Job Title</h3>
        <h4>Company Name</h4>
        <span class="timeline-date">2023 - Present</span>
        <ul>
            <li>Achievement with quantified results</li>
            <li>Another achievement</li>
        </ul>
    </div>
</div>
```

### 6. Images

Replace placeholder images:

1. **Profile Image**: Replace the placeholder in the hero section
2. **Project Images**: Add project screenshots to showcase your work
3. **Optimize Images**: Use WebP format for better performance

### 7. Colors and Branding

Customize the color scheme in `styles.css`:

```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #3730a3;
    --text-color: #334155;
    --background-color: #ffffff;
}
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints at:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: <480px

## 🌐 Deployment Options

### GitHub Pages (Free)
1. Create a GitHub repository
2. Upload your files
3. Go to Settings > Pages
4. Select source branch (main/master)
5. Your site will be available at `https://yourusername.github.io/repository-name`

### Netlify (Free)
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Get instant deployment with custom domain options

### Vercel (Free)
1. Create account at [vercel.com](https://vercel.com)
2. Import from GitHub or upload files
3. Automatic deployments on code changes

### CloudFlare Pages (Free)
1. Create account at [cloudflare.com](https://cloudflare.com)
2. Connect your GitHub repository
3. Fast global CDN included

## 🔧 Contact Form Setup

The contact form currently simulates submission. To make it functional:

### Option 1: Formspree (Easiest)
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get the endpoint
3. Update the form action:
```html
<form action="https://formspree.io/f/your-form-id" method="POST">
```

### Option 2: Netlify Forms
1. Add `netlify` attribute to your form:
```html
<form netlify name="contact">
```

### Option 3: Custom Backend
Replace the `submitForm` function in `script.js` with your API endpoint.

## 📈 Performance Optimization

- **Images**: Compress and use WebP format
- **CSS**: Already minified and optimized
- **JavaScript**: Vanilla JS for minimal overhead
- **Fonts**: Using Google Fonts with display swap
- **Caching**: Set appropriate cache headers

## 🔍 SEO Optimization

Add these meta tags to the `<head>` section:

```html
<meta name="description" content="Your name - Data Engineer portfolio showcasing projects in Python, SQL, cloud technologies, and big data processing.">
<meta name="keywords" content="data engineer, python, sql, aws, data pipeline, big data">
<meta name="author" content="Your Name">
<meta property="og:title" content="Your Name - Data Engineer">
<meta property="og:description" content="Portfolio description">
<meta property="og:image" content="link-to-your-image.jpg">
<meta property="og:url" content="your-website-url.com">
```

## 🎯 Best Practices for Data Engineering Portfolios

### Project Selection
- **Real-world Impact**: Show projects with quantified business results
- **Technical Depth**: Include both technical implementation and business value
- **Variety**: Showcase different types of projects (streaming, batch, ML, etc.)

### Project Documentation
- **Problem Statement**: Clear description of what you solved
- **Technical Solution**: Architecture diagrams and technology choices
- **Results**: Quantified improvements (performance, cost, reliability)
- **Code Quality**: Clean, documented code in GitHub repositories

### Skills Emphasis
- **Programming**: Python, SQL, Scala, Java
- **Big Data**: Spark, Kafka, Hadoop, Airflow
- **Cloud Platforms**: AWS, GCP, Azure
- **Databases**: PostgreSQL, MongoDB, Redshift, Snowflake
- **DevOps**: Docker, Kubernetes, CI/CD

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

If you need help customizing this portfolio or have questions, feel free to:
- Open an issue in the repository
- Contact me at [your-email@example.com]

---

**Made with ❤️ for the Data Engineering Community**

Remember to customize this portfolio to reflect your unique experience and personality. Good luck with your job search! 🚀 