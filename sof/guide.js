// Smooth scroll for navigation
document.querySelectorAll('.guide-nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all items
        document.querySelectorAll('.guide-nav-item').forEach(nav => {
            nav.classList.remove('active');
        });
        
        // Add active class to clicked item
        this.classList.add('active');
        
        // Scroll to section
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Highlight active section on scroll
const sections = document.querySelectorAll('.guide-section');
const navItems = document.querySelectorAll('.guide-nav-item');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// Copy code blocks on click
document.querySelectorAll('.code-block').forEach(block => {
    block.style.cursor = 'pointer';
    block.title = 'Cliquez pour copier';
    
    block.addEventListener('click', function() {
        const code = this.querySelector('code').textContent;
        navigator.clipboard.writeText(code).then(() => {
            const originalBg = this.style.background;
            this.style.background = 'rgba(0, 255, 65, 0.2)';
            
            setTimeout(() => {
                this.style.background = originalBg;
            }, 500);
        });
    });
});

// Print guide
function printGuide() {
    window.print();
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + P for print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printGuide();
    }
});

console.log('Guide d\'utilisation chargé avec succès!');

// Toggle Guide Sidebar for Mobile
function toggleGuideSidebar() {
    const sidebar = document.getElementById('guideSidebar');
    sidebar.classList.toggle('active');
}

// Close sidebar when clicking on a link (mobile)
document.querySelectorAll('.guide-nav-item').forEach(item => {
    item.addEventListener('click', function() {
        if (window.innerWidth <= 1024) {
            const sidebar = document.getElementById('guideSidebar');
            sidebar.classList.remove('active');
        }
    });
});

// Close sidebar on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        const sidebar = document.getElementById('guideSidebar');
        sidebar.classList.remove('active');
    }
});

// Mobile Performance Optimization
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}
