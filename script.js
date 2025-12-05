// Data for Projects
const PROJECTS = [
    {
        id: 1,
        title: 'E-Commerce Dashboard',
        description: 'A comprehensive analytics dashboard for online retailers. Features real-time sales tracking, inventory management, and customer insights visualization.',
        tags: ['HTML', 'JS', 'Tailwind', 'Chart.js'],
        imageUrl: 'https://picsum.photos/800/600?random=1',
    },
    {
        id: 2,
        title: 'AI Task Manager',
        description: 'Smart task management application that uses AI to prioritize daily activities. Integrates with Gemini API for intelligent scheduling suggestions.',
        tags: ['JavaScript', 'Gemini API', 'Node.js'],
        imageUrl: 'https://picsum.photos/800/600?random=2',
    },
    {
        id: 3,
        title: 'Crypto Portfolio Tracker',
        description: 'Real-time cryptocurrency tracking application featuring live price updates, portfolio value calculation, and historical performance charts.',
        tags: ['JavaScript', 'API', 'Charts'],
        imageUrl: 'https://picsum.photos/800/600?random=3',
    },
];

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    renderProjects();
    initForm();
    initFooter();
    lucide.createIcons(); // Initialize Lucide icons
});

// Navbar Logic
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    let isMenuOpen = false;

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('bg-background/80', 'backdrop-blur-md', 'border-b', 'border-white/10');
            navbar.classList.remove('bg-transparent');
        } else {
            navbar.classList.remove('bg-background/80', 'backdrop-blur-md', 'border-b', 'border-white/10');
            navbar.classList.add('bg-transparent');
        }
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            mobileMenu.classList.add('hidden');
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons(); // Re-render icon
    });

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            isMenuOpen = false;
            mobileMenu.classList.add('hidden');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
}

// Render Projects
function renderProjects() {
    const container = document.getElementById('projects-container');
    
    const projectsHTML = PROJECTS.map(project => `
        <div class="group bg-surface border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 flex flex-col">
            <div class="relative h-48 overflow-hidden">
                <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                <img src="${project.imageUrl}" alt="${project.title}" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div class="p-6 flex-1 flex flex-col">
                <h3 class="text-xl font-bold text-white mb-2">${project.title}</h3>
                <p class="text-secondary text-sm mb-4 flex-1">${project.description}</p>
                
                <div class="flex flex-wrap gap-2 mb-6">
                    ${project.tags.map(tag => `
                        <span class="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full">
                            ${tag}
                        </span>
                    `).join('')}
                </div>

                <div class="flex items-center gap-4 mt-auto">
                    <button class="flex items-center gap-2 text-sm text-white hover:text-primary transition-colors">
                        <i data-lucide="github" class="w-4 h-4"></i> Code
                    </button>
                    <button class="flex items-center gap-2 text-sm text-white hover:text-primary transition-colors">
                        <i data-lucide="external-link" class="w-4 h-4"></i> Demo
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    container.innerHTML = projectsHTML;
}

// Form Handling
function initForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        alert(`Thank you ${name}! Your message has been sent.`);
        form.reset();
    });
}

// Footer Year
function initFooter() {
    const yearEl = document.getElementById('footer-year');
    const currentYear = new Date().getFullYear();
    yearEl.textContent = `© ${currentYear} Zehan Portfolio. All rights reserved.`;
}