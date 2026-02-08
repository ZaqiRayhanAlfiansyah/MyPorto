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

// Add scroll effect to navigation
let lastScroll = 0;
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        nav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and timeline items
document.querySelectorAll('.about-card, .timeline-item, .skill-category, .cert-card, .project-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Photo upload functionality
const photoUpload = document.getElementById('photoUpload');
const profileImg = document.getElementById('profileImg');

if (photoUpload && profileImg) {
    photoUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Check if file is an image
            if (!file.type.startsWith('image/')) {
                alert('Mohon upload file gambar (JPG, PNG, dll.)');
                return;
            }

            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Ukuran file terlalu besar. Maksimal 5MB.');
                return;
            }

            const reader = new FileReader();
            
            reader.onload = function(e) {
                profileImg.src = e.target.result;
                
                // Save to localStorage
                try {
                    localStorage.setItem('profilePhoto', e.target.result);
                } catch (err) {
                    console.warn('Tidak dapat menyimpan foto ke localStorage:', err);
                }
            };
            
            reader.onerror = function() {
                alert('Terjadi kesalahan saat membaca file.');
            };
            
            reader.readAsDataURL(file);
        }
    });

    // Load saved photo from localStorage on page load
    window.addEventListener('load', () => {
        const savedPhoto = localStorage.getItem('profilePhoto');
        if (savedPhoto) {
            profileImg.src = savedPhoto;
        }
    });
}

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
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

// Add typing effect to hero title (optional - can be enabled/disabled)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment below to enable typing effect on page load
// window.addEventListener('load', () => {
//     const heroTitle = document.querySelector('h1');
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 80);
// });

// Mobile menu toggle (if you want to add hamburger menu later)
function createMobileMenu() {
    const nav = document.querySelector('nav .container');
    const navLinks = document.querySelector('.nav-links');
    
    // Create hamburger button
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '☰';
    hamburger.style.display = 'none';
    hamburger.style.background = 'transparent';
    hamburger.style.border = 'none';
    hamburger.style.color = 'var(--accent)';
    hamburger.style.fontSize = '1.8rem';
    hamburger.style.cursor = 'pointer';
    
    // Toggle menu
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
    });
    
    // Insert hamburger before nav links
    nav.insertBefore(hamburger, navLinks);
    
    // Show hamburger on mobile
    function handleResize() {
        if (window.innerWidth <= 768) {
            hamburger.style.display = 'block';
        } else {
            hamburger.style.display = 'none';
            navLinks.classList.remove('mobile-active');
        }
    }
    
    window.addEventListener('resize', handleResize);
    handleResize();
}

// Uncomment to enable mobile menu
// createMobileMenu();

// Parallax effect for hero section (optional)
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled / 800;
    }
});

// Add smooth reveal animation for profile photo
const profilePhoto = document.querySelector('.profile-photo');
if (profilePhoto) {
    const photoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    }, { threshold: 0.5 });
    
    profilePhoto.style.opacity = '0';
    profilePhoto.style.transform = 'scale(0.8) rotate(-5deg)';
    profilePhoto.style.transition = 'all 0.6s ease-out';
    photoObserver.observe(profilePhoto);
}

console.log('Portfolio website loaded successfully! 🚀');