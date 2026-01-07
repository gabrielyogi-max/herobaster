document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
            // Change logo text color if needed, handled by CSS specific selectors in index.html
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    });

    // Mobile Menu Toggle (Simple implementation)
    const mobileBtn = document.querySelector('button.md\\:hidden');
    const mobileMenuContainer = document.createElement('div');
    mobileMenuContainer.className = 'fixed inset-0 bg-black bg-opacity-95 z-[60] flex flex-col justify-center items-center space-y-8 text-white transition-transform duration-300 transform translate-x-full md:hidden';
    mobileMenuContainer.innerHTML = `
        <button class="absolute top-8 right-8 text-3xl hover:text-gray-300">&times;</button>
        <a href="#home" class="text-2xl font-bold tracking-widest hover:text-gray-300">HOME</a>
        <a href="#about" class="text-2xl font-bold tracking-widest hover:text-gray-300">ABOUT</a>
        <a href="#services" class="text-2xl font-bold tracking-widest hover:text-gray-300">SERVICES</a>
        <a href="#portfolio" class="text-2xl font-bold tracking-widest hover:text-gray-300">PORTFOLIO</a>
        <a href="#contact" class="text-2xl font-bold tracking-widest hover:text-gray-300">CONTACT</a>
    `;
    document.body.appendChild(mobileMenuContainer);

    const closeBtn = mobileMenuContainer.querySelector('button');

    function toggleMenu() {
        mobileMenuContainer.classList.toggle('translate-x-full');
    }

    mobileBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);
    
    // Close menu when clicking a link
    mobileMenuContainer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // 3D Tilt Effect
    const cards = document.querySelectorAll('.tilt-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate rotation
            // -10 to 10 degrees range
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
});
