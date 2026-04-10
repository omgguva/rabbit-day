document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = 'none';
        }
    });

    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Slider Logic
    const slider = document.getElementById('egg-slider');
    if (slider) {
        const track = slider.querySelector('.slider-track');
        const slides = Array.from(track.children);
        const dotsContainer = slider.querySelector('.slider-dots');
        let currentSlide = 0;

        // Create dots
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });

        const dots = Array.from(dotsContainer.children);

        function goToSlide(index) {
            currentSlide = index;
            track.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            goToSlide(currentSlide);
        }

        let autoPlay = setInterval(nextSlide, 3000);

        slider.addEventListener('mouseenter', () => clearInterval(autoPlay));
        slider.addEventListener('mouseleave', () => autoPlay = setInterval(nextSlide, 3000));
    }

    // Falling Powder Particle Effect
    const colors = ['#FFB7B2', '#B5EAD7', '#C7CEEA', '#FFDAC1', '#FFFFD1'];

    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.3) return; // Limit particle count

        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 8 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        particle.style.left = `${e.clientX}px`;
        particle.style.top = `${e.clientY}px`;

        document.body.appendChild(particle);

        const destinationX = (Math.random() - 0.5) * 100;
        const destinationY = Math.random() * 200 + 100;
        const rotation = Math.random() * 360;

        const animation = particle.animate([
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 0.8 },
            { transform: `translate(${destinationX}px, ${destinationY}px) scale(0) rotate(${rotation}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 1000 + 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)',
        });

        animation.onfinish = () => particle.remove();
    });
});
