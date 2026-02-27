// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Progress Bar Animation
window.addEventListener('scroll', () => {
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        const rect = progressBar.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            progressBar.style.width = progressBar.style.width || '25%';
        }
    }
});

// Form Validation (for contact forms)
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;

    const email = form.querySelector('input[type="email"]');
    const name = form.querySelector('input[type="text"]');
    const message = form.querySelector('textarea');

    if (email && !email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showError(email, 'Please enter a valid email address');
        return false;
    }

    if (name && name.value.trim().length < 2) {
        showError(name, 'Name must be at least 2 characters');
        return false;
    }

    if (message && message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters');
        return false;
    }

    return true;
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const error = formGroup.querySelector('.error') || document.createElement('small');
    error.className = 'error';
    error.textContent = message;
    error.style.color = 'red';
    formGroup.appendChild(error);
    input.style.borderColor = 'red';

    setTimeout(() => {
        error.remove();
        input.style.borderColor = '';
    }, 3000);
}

// Donation Amount Selection
function selectDonationAmount(amount) {
    const amountInput = document.getElementById('donation-amount');
    if (amountInput) {
        amountInput.value = amount;
        
        // Update active state
        document.querySelectorAll('.amount-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
    }
}

// Custom Donation Amount
function handleCustomAmount() {
    const customInput = document.getElementById('custom-amount');
    const amountInput = document.getElementById('donation-amount');
    
    if (customInput && amountInput) {
        amountInput.value = customInput.value;
        
        // Remove active state from preset buttons
        document.querySelectorAll('.amount-btn').forEach(btn => {
            btn.classList.remove('active');
        });
    }
}

// Team Member Filter
function filterTeam(category) {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        if (category === 'all' || member.dataset.category === category) {
            member.style.display = 'block';
        } else {
            member.style.display = 'none';
        }
    });

    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Social Media Feed Simulation
function updateSocialFeed() {
    const feeds = document.querySelectorAll('.social-feed');
    
    feeds.forEach(feed => {
        // Simulate new posts
        const posts = feed.querySelectorAll('.social-post');
        posts.forEach(post => {
            const timeAgo = post.querySelector('.time-ago');
            if (timeAgo) {
                const currentText = timeAgo.textContent;
                const minutes = parseInt(currentText.match(/\d+/)?.[0] || 0);
                if (minutes < 59) {
                    timeAgo.textContent = `${minutes + 1} minutes ago`;
                } else {
                    timeAgo.textContent = '1 hour ago';
                }
            }
        });
    });
}

// Update social feeds every minute
setInterval(updateSocialFeed, 60000);

// Money Management Chart
function initMoneyChart() {
    const canvas = document.getElementById('money-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Simple bar chart implementation
    const data = [
        { label: 'Donations', value: 2500, color: '#FFA500' },
        { label: 'Expenses', value: 800, color: '#FFD700' },
        { label: 'Remaining', value: 1700, color: '#28a745' }
    ];

    const barWidth = 80;
    const barSpacing = 40;
    const maxHeight = 200;
    const maxValue = Math.max(...data.map(d => d.value));

    data.forEach((item, index) => {
        const barHeight = (item.value / maxValue) * maxHeight;
        const x = index * (barWidth + barSpacing) + 50;
        const y = canvas.height - barHeight - 50;

        // Draw bar
        ctx.fillStyle = item.color;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Draw label
        ctx.fillStyle = '#333';
        ctx.font = '12px Poppins';
        ctx.textAlign = 'center';
        ctx.fillText(item.label, x + barWidth / 2, canvas.height - 30);

        // Draw value
        ctx.fillText(`$${item.value}`, x + barWidth / 2, y - 10);
    });
}

// Initialize charts when page loads
window.addEventListener('load', () => {
    initMoneyChart();
});

// Progress Tracker
function updateProgress() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    progressBars.forEach(bar => {
        const targetWidth = bar.dataset.target || bar.style.width;
        const currentWidth = 0;
        
        // Animate progress bar
        let width = 0;
        const interval = setInterval(() => {
            if (width >= parseInt(targetWidth)) {
                clearInterval(interval);
                return;
            }
            width += 1;
            bar.style.width = width + '%';
        }, 20);
    });
}

// Countdown Timer for Fundraising Deadlines
function initCountdown() {
    const countdownElements = document.querySelectorAll('.countdown');
    
    countdownElements.forEach(element => {
        const targetDate = new Date(element.dataset.target);
        
        function updateCountdown() {
            const now = new Date();
            const difference = targetDate - now;
            
            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
                
                element.innerHTML = `${days}d ${hours}h ${minutes}m`;
            } else {
                element.innerHTML = 'Fundraising Complete!';
            }
        }
        
        updateCountdown();
        setInterval(updateCountdown, 60000); // Update every minute
    });
}

// Initialize countdown when page loads
window.addEventListener('load', () => {
    initCountdown();
});

// Scroll Animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            element.classList.add('animated');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Currency Formatter
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Number Animator for Statistics
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.dataset.format === 'currency') {
            element.textContent = formatCurrency(current);
        } else if (element.dataset.format === 'percentage') {
            element.textContent = Math.round(current) + '%';
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

// Initialize number animations
window.addEventListener('load', () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const text = stat.textContent;
        const number = parseInt(text.replace(/[^0-9]/g, ''));
        
        if (text.includes('$')) {
            stat.dataset.format = 'currency';
            animateNumber(stat, number);
        } else if (text.includes('%')) {
            stat.dataset.format = 'percentage';
            animateNumber(stat, number);
        } else {
            animateNumber(stat, number);
        }
    });
});

console.log('Bufori Bright website loaded successfully!');
