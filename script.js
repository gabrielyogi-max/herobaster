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
});
