// Sidebar Navigation
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
    });
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');

menuToggle?.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Close sidebar on outside click (mobile)
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// Quick Actions
function generateUSDT() {
    const amount = prompt('أدخل المبلغ المراد توليده (USDT):');
    if (amount && !isNaN(amount) && amount > 0) {
        showLoading('جاري توليد ' + amount + ' USDT...');
        setTimeout(() => {
            hideLoading();
            showSuccess('تم توليد ' + amount + ' USDT بنجاح!');
            updateBalance(amount);
        }, 3000);
    }
}

function transferFunds() {
    const address = prompt('أدخل عنوان المحفظة:');
    if (address) {
        const amount = prompt('أدخل المبلغ:');
        if (amount && !isNaN(amount) && amount > 0) {
            showLoading('جاري التحويل...');
            setTimeout(() => {
                hideLoading();
                showSuccess('تم التحويل بنجاح!');
            }, 2500);
        }
    }
}

function downloadSoftware() {
    const platform = prompt('اختر النظام:\n1. Windows\n2. macOS\n3. Linux\n4. Android');
    if (platform) {
        showLoading('جاري تحضير التحميل...');
        setTimeout(() => {
            hideLoading();
            showSuccess('تم بدء التحميل!');
        }, 1500);
    }
}

function viewHistory() {
    document.querySelector('.transactions-section').scrollIntoView({ behavior: 'smooth' });
}

// Download Functions
function downloadWindows() {
    showLoading('جاري تحميل النسخة لـ Windows...');
    setTimeout(() => {
        hideLoading();
        showSuccess('تم بدء التحميل! تحقق من مجلد التحميلات.');
    }, 2000);
}

function downloadMac() {
    showLoading('جاري تحميل النسخة لـ macOS...');
    setTimeout(() => {
        hideLoading();
        showSuccess('تم بدء التحميل! تحقق من مجلد التحميلات.');
    }, 2000);
}

function downloadLinux() {
    showLoading('جاري تحميل النسخة لـ Linux...');
    setTimeout(() => {
        hideLoading();
        showSuccess('تم بدء التحميل! تحقق من مجلد التحميلات.');
    }, 2000);
}

function downloadAndroid() {
    showLoading('جاري تحميل النسخة لـ Android...');
    setTimeout(() => {
        hideLoading();
        showSuccess('تم بدء التحميل! تحقق من مجلد التحميلات.');
    }, 2000);
}

// Helper Functions
function showLoading(message) {
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            flex-direction: column;
            gap: 20px;
        ">
            <div style="
                width: 60px;
                height: 60px;
                border: 5px solid rgba(255, 215, 0, 0.2);
                border-top-color: #FFD700;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            "></div>
            <p style="color: #FFD700; font-size: 18px; font-weight: 600;">${message}</p>
        </div>
        <style>
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        </style>
    `;
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.remove();
    }
}

function showSuccess(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #4CAF50, #2E7D32);
        color: white;
        padding: 20px 40px;
        border-radius: 10px;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(76, 175, 80, 0.3);
        animation: slideDown 0.5s ease;
    `;
    notification.innerHTML = `
        <i class="fas fa-check-circle" style="margin-left: 10px;"></i>
        ${message}
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

function updateBalance(amount) {
    const balanceElement = document.querySelector('.stat-value');
    if (balanceElement) {
        const currentBalance = parseFloat(balanceElement.textContent.replace(/[^0-9.]/g, ''));
        const newBalance = currentBalance + parseFloat(amount);
        balanceElement.textContent = newBalance.toLocaleString() + ' USDT';
    }
}

// Real-time Stats Update (Simulation)
function updateStats() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        if (stat.textContent.includes('%')) {
            const currentValue = parseFloat(stat.textContent);
            const change = (Math.random() - 0.5) * 0.5;
            const newValue = (currentValue + change).toFixed(1);
            stat.textContent = newValue + '%';
        }
    });
}

// Update stats every 30 seconds
setInterval(updateStats, 30000);

// Notification Click
document.querySelector('.notification-btn')?.addEventListener('click', () => {
    showSuccess('لديك 3 إشعارات جديدة');
});

// Table Row Click
document.querySelectorAll('.details-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('تفاصيل العملية:\n\nالمعرف: TX123456789\nالحالة: مكتمل\nالوقت: 2024-01-15 14:30\nالرسوم: 0 USDT');
    });
});

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translate(-50%, -100%);
            opacity: 0;
        }
        to {
            transform: translate(-50%, 0);
            opacity: 1;
        }
    }
    
    @keyframes slideUp {
        from {
            transform: translate(-50%, 0);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Check Authentication
function checkAuth() {
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'login.html';
    } else {
        loadUserData(JSON.parse(user));
    }
}

// Load User Data
function loadUserData(user) {
    const userName = document.getElementById('userName');
    const welcomeText = document.getElementById('welcomeText');
    const displayName = user.name || user.email || 'مستخدم';
    
    if (userName) userName.textContent = displayName;
    if (welcomeText) welcomeText.textContent = 'مرحباً، ' + displayName;
    
    const userAvatar = document.getElementById('userAvatar');
    if (userAvatar) {
        userAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=FFD700&color=000`;
    }
    
    if (user.balance) {
        const balanceElement = document.querySelector('.stat-value');
        if (balanceElement) {
            balanceElement.textContent = user.balance.toLocaleString() + ' USDT';
        }
    }
}

// Initialize
checkAuth();
console.log('Dashboard loaded successfully!');
