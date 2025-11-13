// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Project Modal Functionality
const modal = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');
const modalClose = document.querySelector('.modal-close');

// Project data for modals
const projectData = {
    1: {
        title: 'Real-time Data Pipeline',
        description: 'A comprehensive real-time data processing system built to handle high-velocity streaming data from multiple sources.',
        challenge: 'The main challenge was processing 1M+ events per minute while maintaining low latency and high availability. The existing batch processing system couldn\'t handle the real-time requirements.',
        solution: 'Implemented a scalable architecture using Apache Kafka for message streaming, Spark Streaming for real-time processing, and AWS infrastructure for auto-scaling capabilities.',
        results: [
            'Reduced data processing latency from hours to seconds',
            'Achieved 99.9% uptime with auto-scaling capabilities',
            'Processed 1M+ events per minute with sub-second latency',
            'Reduced infrastructure costs by 30% through efficient resource utilization'
        ],
        technologies: ['Python', 'Apache Kafka', 'Spark Streaming', 'AWS (EC2, S3, Lambda)', 'Redis', 'PostgreSQL', 'Docker', 'Kubernetes'],
        github: 'https://github.com/yourusername/realtime-pipeline',
        demo: 'https://demo.yoursite.com/pipeline'
    },
    2: {
        title: 'Cloud Data Warehouse',
        description: 'Modern data warehouse solution built on Snowflake with automated ETL processes and comprehensive data quality monitoring.',
        challenge: 'The organization had data scattered across multiple systems with no centralized analytics platform. Data quality issues were causing incorrect business decisions.',
        solution: 'Designed and implemented a cloud-native data warehouse using Snowflake, with dbt for transformations and Apache Airflow for orchestration. Implemented automated data quality checks and monitoring.',
        results: [
            'Centralized data from 15+ different sources',
            'Reduced report generation time by 75%',
            'Implemented automated data quality monitoring with 95% accuracy',
            'Enabled self-service analytics for business users'
        ],
        technologies: ['Snowflake', 'dbt', 'Apache Airflow', 'Python', 'SQL', 'Great Expectations', 'Tableau', 'AWS S3'],
        github: 'https://github.com/yourusername/data-warehouse',
        demo: 'https://demo.yoursite.com/warehouse'
    },
    3: {
        title: 'MLOps Pipeline',
        description: 'End-to-end machine learning operations pipeline with automated training, validation, and deployment capabilities.',
        challenge: 'Manual ML model deployment process was time-consuming and error-prone. No standardized approach for model versioning and monitoring.',
        solution: 'Built a comprehensive MLOps pipeline using MLflow for experiment tracking, Kubernetes for scalable deployment, and automated CI/CD processes for model lifecycle management.',
        results: [
            'Reduced model deployment time from weeks to hours',
            'Implemented automated model monitoring and drift detection',
            'Achieved 99.5% model availability in production',
            'Enabled data scientists to deploy models independently'
        ],
        technologies: ['MLflow', 'Kubernetes', 'Docker', 'Python', 'Scikit-learn', 'TensorFlow', 'Grafana', 'Prometheus', 'Jenkins'],
        github: 'https://github.com/yourusername/mlops-pipeline',
        demo: 'https://demo.yoursite.com/mlops'
    },
    4: {
        title: 'Data Quality Framework',
        description: 'Automated data quality monitoring system that ensures data reliability and catches issues before they impact business operations.',
        challenge: 'Data quality issues were discovered late in the process, causing downstream analytics and reporting problems. Manual data validation was not scalable.',
        solution: 'Developed an automated data quality framework using Great Expectations with custom validation rules, real-time monitoring dashboards, and automated alerting systems.',
        results: [
            'Reduced data quality issues by 85%',
            'Implemented proactive monitoring for 100+ data sources',
            'Automated validation of 500+ data quality rules',
            'Reduced time spent on manual data validation by 90%'
        ],
        technologies: ['Great Expectations', 'Python', 'PostgreSQL', 'Grafana', 'Apache Airflow', 'Slack API', 'Pandas', 'SQLAlchemy'],
        github: 'https://github.com/yourusername/data-quality',
        demo: 'https://demo.yoursite.com/quality'
    }
};

function openModal(projectId) {
    const project = projectData[projectId];
    if (!project) return;

    modalBody.innerHTML = `
        <h2>${project.title}</h2>
        <p class="project-description">${project.description}</p>
        
        <h3>Challenge</h3>
        <p>${project.challenge}</p>
        
        <h3>Solution</h3>
        <p>${project.solution}</p>
        
        <h3>Key Results</h3>
        <ul class="results-list">
            ${project.results.map(result => `<li>${result}</li>`).join('')}
        </ul>
        
        <h3>Technologies Used</h3>
        <div class="modal-tech-stack">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        
        <div class="modal-links">
            <a href="${project.github}" target="_blank" class="btn btn-primary">
                <i class="fab fa-github"></i> View Code
            </a>
            <a href="${project.demo}" target="_blank" class="btn btn-secondary">
                <i class="fas fa-external-link-alt"></i> Live Demo
            </a>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Simple form validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission (replace with actual backend logic)
    submitForm({ name, email, subject, message });
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function submitForm(data) {
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset form and button
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Here you would typically send the data to your backend
        console.log('Form submitted:', data);
    }, 2000);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => removeNotification(notification), 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.skill-category, .project-card, .timeline-item, .about-stats');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Typing animation for hero section
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const originalText = heroSubtitle.textContent;
        typeWriter(heroSubtitle, originalText, 150);
    }
});

// Add scroll-to-top button
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.setAttribute('aria-label', 'Scroll to top');
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            button.classList.add('visible');
        } else {
            button.classList.remove('visible');
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll-to-top button
document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// Preloader (optional)
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// Add some additional CSS for animations and scroll-to-top button
const additionalStyles = `
<style>
/* Notification Styles */
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: translateX(400px);
    transition: transform 0.3s ease;
    z-index: 3000;
    max-width: 400px;
}

.notification.show {
    transform: translateX(0);
}

.notification-success {
    border-left: 4px solid #10b981;
}

.notification-error {
    border-left: 4px solid #ef4444;
}

.notification-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
}

.notification-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #64748b;
    transition: color 0.3s ease;
}

.notification-close:hover {
    color: #1e293b;
}

/* Modal Styles */
.project-description {
    font-size: 1.1rem;
    margin-bottom: 2rem;
    color: #64748b;
    line-height: 1.7;
}

.modal-body h2 {
    color: #1e293b;
    margin-bottom: 1rem;
    font-size: 2rem;
}

.modal-body h3 {
    color: #1e293b;
    margin: 2rem 0 1rem 0;
    font-size: 1.3rem;
}

.results-list {
    list-style: none;
    margin: 1rem 0;
}

.results-list li {
    margin-bottom: 0.5rem;
    padding-left: 2rem;
    position: relative;
    color: #64748b;
}

.results-list li::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #10b981;
    font-weight: bold;
}

.modal-tech-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 1rem 0;
}

.tech-tag {
    background: #f1f5f9;
    color: #4f46e5;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 500;
}

.modal-links {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid #e2e8f0;
}

/* Scroll to top button */
.scroll-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #4f46e5;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
    transform: translateY(100px);
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1000;
}

.scroll-to-top.visible {
    transform: translateY(0);
    opacity: 1;
}

.scroll-to-top:hover {
    background: #3730a3;
    transform: translateY(-2px);
}

/* Animation classes */
.animate-in {
    animation: fadeInUp 0.6s ease forwards;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Active nav link */
.nav-link.active {
    color: #4f46e5;
}

.nav-link.active::after {
    width: 100%;
}

/* Preloader (optional) */
.preloader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
}

.preloader-spinner {
    width: 50px;
    height: 50px;
    border: 3px solid #e2e8f0;
    border-top: 3px solid #4f46e5;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
</style>
`;

// Add the additional styles to the document
document.head.insertAdjacentHTML('beforeend', additionalStyles); 