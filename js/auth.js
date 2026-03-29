document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = loginForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            // Show loading state
            btn.innerHTML = 'Authenticating...';
            btn.style.opacity = '0.8';
            btn.style.cursor = 'not-allowed';
            
            // Mock auth delay
            setTimeout(() => {
                btn.innerHTML = 'Success!';
                btn.style.backgroundColor = '#10b981'; // success green
                
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 500);
            }, 1000);
        });
    }
});
