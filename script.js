document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navigation Logic
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    const navLinks = document.querySelectorAll('.nav-item');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // Close menu when clicking a link (mobile friendly)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });
    });

    // 2. Theme Toggle Logic
    const themeBtn = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', newTheme);
        themeBtn.textContent = newTheme === 'dark' ? '🌓' : '🌑';
    });

    // 3. Currency Logic
    const currencyToggle = document.getElementById('currencyToggle');
    const priceAmounts = document.querySelectorAll('.amount');

    currencyToggle.addEventListener('change', () => {
        priceAmounts.forEach(price => {
            const inr = price.getAttribute('data-inr');
            const usd = price.getAttribute('data-usd');
            
            if (currencyToggle.checked) {
                // To USD
                price.textContent = `$${usd}`;
            } else {
                // To INR
                price.textContent = `₹${parseInt(inr).toLocaleString('en-IN')}`;
                if(inr === "25000") price.textContent += "+";
            }
        });
    });

    // 4. Reveal on Scroll Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});
