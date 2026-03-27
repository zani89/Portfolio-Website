// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Simple Typing Effect for the Header
    const heroText = "Zainab Fatima";
    const target = document.querySelector('.text-gradient');
    if (target) {
        target.innerText = ""; // Clear existing text
        let i = 0;
        function type() {
            if (i < heroText.length) {
                target.innerHTML += heroText.charAt(i);
                i++;
                setTimeout(type, 150);
            }
        }
        type();
    }

    // 2. Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Adjust for sticky navbar height
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Simple Console Greeting (Fun for Devs checking your site)
    console.log("%cHello! Thanks for checking out my portfolio.", "color: #4f46e5; font-size: 20px; font-weight: bold;");
});