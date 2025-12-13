// Check if user is logged in and update navbar
window.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const loginBtn = document.getElementById('loginBtn');
    const userDropdown = document.getElementById('userDropdown');
    
    if (user && loginBtn) {
        loginBtn.innerHTML = `<i class="fas fa-user-circle"></i> ${user.name || user.email.split('@')[0]}`;
        loginBtn.onclick = (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        };
    }
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown && !e.target.closest('.user-menu-container')) {
        userDropdown.classList.remove('show');
    }
});

// Logout function
function logout() {
    localStorage.removeItem('user');
    window.location.reload();
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar Active Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Scroll to Products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Show Demo
function showDemo() {
    alert('سيتم إضافة فيديو توضيحي قريباً!');
}

// Login Modal
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

// Telegram Login Callback
function onTelegramAuth(user) {
    console.log('Logged in as:', user);
    // Send user data to backend for verification
    // user object contains: id, first_name, last_name, username, photo_url, auth_date, hash
    
    // Store user info
    localStorage.setItem('telegram_user', JSON.stringify(user));
    
    // Close modal and redirect
    closeLoginModal();
    alert(`مرحباً ${user.first_name}! تم تسجيل الدخول بنجاح`);
    window.location.href = 'dashboard.html';
}

// Payment Modal
let selectedProduct = '';
const productDetails = {
    'basic': { name: 'USDT FLASH GENERATOR PRO V1', price: 299, amount: '10,000 USDT' },
    'advanced': { name: 'USDT FLASH GENERATOR PRO V2', price: 399, amount: '25,000 USDT' },
    'pro': { name: 'USDT FLASH GENERATOR PRO V3', price: 599, amount: '50,000 USDT' }
};

let selectedTxidOption = 'both';

function buyProduct(product) {
    selectedProduct = product;
    const details = productDetails[product];
    
    if (!details) {
        alert('Invalid product selection');
        return;
    }
    
    document.getElementById('modal-product-name').textContent = details.name;
    document.getElementById('modal-product-amount').textContent = details.amount;
    document.getElementById('modal-product-price').textContent = `$${details.price}`;
    
    const walletAmount = details.price - 199;
    document.getElementById('wallet-amount').textContent = `$${walletAmount}`;
    document.getElementById('wallet-only-amount').textContent = `$${walletAmount}`;
    document.getElementById('total-amount').textContent = `$${details.price}`;
    
    selectTxidOption('both');
    document.getElementById('cryptoPaymentModal').style.display = 'block';
}

function selectTxidOption(option) {
    selectedTxidOption = option;
    
    document.querySelectorAll('.option-item').forEach(item => item.classList.remove('selected'));
    document.querySelectorAll('.txid-item').forEach(item => item.classList.remove('show'));
    
    if (option === 'program') {
        document.querySelector('.option-item:nth-child(1)').classList.add('selected');
        document.getElementById('program-txid-section').classList.add('show');
    } else if (option === 'wallet') {
        document.querySelector('.option-item:nth-child(2)').classList.add('selected');
        document.getElementById('wallet-txid-section').classList.add('show');
    } else if (option === 'both') {
        document.querySelector('.option-item:nth-child(3)').classList.add('selected');
        document.getElementById('program-txid-section').classList.add('show');
        document.getElementById('wallet-txid-section').classList.add('show');
    }
}

function closePaymentModal() {
    document.getElementById('cryptoPaymentModal').style.display = 'none';
}

let selectedDevice = '';

function selectDevice(device) {
    selectedDevice = device;
    const deviceOptions = document.querySelectorAll('.network-option');
    deviceOptions.forEach(opt => {
        if (opt.onclick && opt.onclick.toString().includes(device)) {
            opt.classList.add('selected');
        } else if (!opt.onclick.toString().includes('selectNetwork')) {
            opt.classList.remove('selected');
        }
    });
}

function selectNetwork(network) {
    // BTC is already selected by default, no action needed
    return;
}

function copyAddress() {
    const address = document.getElementById('crypto-address').textContent;
    navigator.clipboard.writeText(address).then(() => {
        const btn = event.target.closest('button');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
        }, 2000);
    });
}

function confirmPayment() {
    if (!selectedDevice) {
        alert('Please select device type');
        return;
    }
    
    const programTxid = document.getElementById('program-txid').value.trim();
    const walletTxid = document.getElementById('wallet-txid').value.trim();
    
    if (selectedTxidOption === 'program' && !programTxid) {
        alert('Please enter Program Transaction ID');
        return;
    }
    
    if (selectedTxidOption === 'wallet' && !walletTxid) {
        alert('Please enter Flash Wallet Transaction ID');
        return;
    }
    
    if (selectedTxidOption === 'both' && (!programTxid || !walletTxid)) {
        alert('Please enter both Transaction IDs');
        return;
    }
    
    closePaymentModal();
    showVerificationModal();
}

function showVerificationModal() {
    const modal = document.createElement('div');
    modal.id = 'verificationModal';
    modal.style.cssText = 'display: flex; position: fixed; z-index: 3000; left: 0; top: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.95); align-items: center; justify-content: center;';
    
    modal.innerHTML = `
        <div style="background: var(--secondary-black); padding: 50px; border-radius: 25px; text-align: center; border: 3px solid var(--neon-green); box-shadow: 0 0 60px rgba(0, 255, 65, 0.6); max-width: 500px;">
            <div style="position: relative; width: 150px; height: 150px; margin: 0 auto 30px;">
                <svg style="transform: rotate(-90deg); width: 100%; height: 100%;">
                    <circle cx="75" cy="75" r="65" fill="none" stroke="rgba(0, 255, 65, 0.1)" stroke-width="8"/>
                    <circle id="progressCircle" cx="75" cy="75" r="65" fill="none" stroke="var(--neon-green)" stroke-width="8" stroke-dasharray="408.4" stroke-dashoffset="0" style="filter: drop-shadow(0 0 10px var(--neon-green)); transition: stroke-dashoffset 1s linear;"/>
                </svg>
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: var(--neon-green); font-size: 32px; font-weight: 900; text-shadow: 0 0 20px rgba(0, 255, 65, 0.8);">
                    <span id="timerDisplay">2:00</span>
                </div>
            </div>
            <h2 style="color: var(--neon-green); font-size: 28px; margin-bottom: 20px; text-shadow: 0 0 20px rgba(0, 255, 65, 0.8);">Verifying Payment...</h2>
            <p style="color: var(--text-white); font-size: 16px; line-height: 1.8; margin-bottom: 15px;">Please wait while we verify your transaction.</p>
            <p style="color: var(--text-gray); font-size: 14px;">You will be redirected to the download page once verification is complete.</p>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    let timeLeft = 120;
    const circle = document.getElementById('progressCircle');
    const display = document.getElementById('timerDisplay');
    const circumference = 408.4;
    
    display.textContent = '2:00';
    
    const timer = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        display.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        const offset = circumference - (timeLeft / 120) * circumference;
        circle.style.strokeDashoffset = offset;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            modal.remove();
            alert('Please complete the payment to access the program.');
        }
    }, 1000);
}

function contactSales() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Close modals on outside click
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const paymentModal = document.getElementById('cryptoPaymentModal');
    
    if (event.target == loginModal) {
        loginModal.style.display = 'none';
    }
    if (event.target == paymentModal) {
        paymentModal.style.display = 'none';
    }
}

// Mobile Menu Functions
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('mobileOverlay');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
}

function closeMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('mobileOverlay');
    menu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Close mobile menu on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
});

// Prevent scroll on mobile menu open
document.addEventListener('touchmove', (e) => {
    const menu = document.getElementById('mobileMenu');
    if (menu && menu.classList.contains('active') && !menu.contains(e.target)) {
        e.preventDefault();
    }
}, { passive: false });

// Animation on Scroll (Optimized for Mobile)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.product-card, .feature-card, .support-card, .gallery-item, .feature-card-modern').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Contact Form
document.querySelector('.contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت.');
    e.target.reset();
});



// Cursor Effect (Desktop Only)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
        const cursor = document.createElement('div');
        cursor.className = 'cursor-effect';
        cursor.style.cssText = `position: absolute; width: 10px; height: 10px; background: var(--neon-green); border-radius: 50%; pointer-events: none; left: ${e.pageX}px; top: ${e.pageY}px; z-index: 9999; animation: cursorFade 1s ease-out forwards;`;
        document.body.appendChild(cursor);
        
        setTimeout(() => {
            cursor.remove();
        }, 1000);
    });
}

// Add cursor fade animation
const style = document.createElement('style');
style.textContent = `
    @keyframes cursorFade {
        to {
            opacity: 0;
            transform: scale(3);
        }
    }
`;
document.head.appendChild(style);

// Mobile Performance Optimization
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// Lazy Loading Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Prevent Zoom on Input Focus (iOS)
if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
    const viewport = document.querySelector('meta[name=viewport]');
    if (viewport) {
        viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
    }
}

// Add Pull to Refresh Indicator
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].clientY;
    if (touchEndY - touchStartY > 100 && window.scrollY === 0) {
        // Pull to refresh action
        console.log('Pull to refresh triggered');
    }
}, { passive: true });
