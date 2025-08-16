// Mobile optimization for Falling Stars website

document.addEventListener('DOMContentLoaded', function() {
    
    // Request landscape orientation on mobile devices
    function requestLandscape() {
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(function(error) {
                console.log('Orientation lock not supported or denied');
            });
        }
    }
    
    // Check if device is mobile
    function isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               (window.innerWidth <= 768 && window.innerHeight <= 1024);
    }
    
    // Handle orientation changes
    function handleOrientationChange() {
        const isLandscape = window.innerWidth > window.innerHeight;
        const body = document.body;
        
        if (isMobile()) {
            if (isLandscape) {
                body.classList.add('landscape-mode');
                body.classList.remove('portrait-mode');
            } else {
                body.classList.add('portrait-mode');
                body.classList.remove('landscape-mode');
            }
        }
    }
    
    // Optimize performance on mobile
    function optimizeForMobile() {
        if (isMobile()) {
            // Adjust meteor complexity and sizing for mobile
            const meteors = document.querySelectorAll('.falling-star');
            const maxMeteors = window.innerWidth < 480 ? 4 : 6;
            
            meteors.forEach((meteor, index) => {
                if (index >= maxMeteors) {
                    meteor.style.display = 'none';
                } else {
                    // Adjust meteor length for mobile - much shorter and more appropriate
                    const currentLength = getComputedStyle(meteor).getPropertyValue('--length');
                    const baseLength = parseInt(currentLength);
                    const mobileLength = Math.min(baseLength * 0.4, 30); // Cap at 30px for mobile
                    meteor.style.setProperty('--length', mobileLength + 'px');
                }
            });
            
            // Add touch-friendly interactions
            document.addEventListener('touchstart', function() {
                // Prevent zoom on double tap
            }, { passive: true });
            
            // Prevent pull-to-refresh on mobile
            document.addEventListener('touchmove', function(e) {
                if (e.touches.length > 1) {
                    e.preventDefault();
                }
            }, { passive: false });
        }
    }
    
    // Handle viewport changes
    function handleResize() {
        handleOrientationChange();
        optimizeForMobile();
    }
    
    // Initialize mobile optimizations
    if (isMobile()) {
        // Try to request landscape orientation
        requestLandscape();
        
        // Add mobile-specific classes
        document.body.classList.add('mobile-device');
        
        // Optimize initial load
        optimizeForMobile();
    }
    
    // Event listeners
    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('resize', handleResize);
    
    // Handle visibility changes (when app goes to background)
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // Pause animations when not visible
            document.body.classList.add('paused');
        } else {
            // Resume animations when visible
            document.body.classList.remove('paused');
        }
    });
    
    // Add loading indicator for mobile
    if (isMobile()) {
        const loadingIndicator = document.createElement('div');
        loadingIndicator.className = 'mobile-loading';
        loadingIndicator.innerHTML = `
            <div class="loading-spinner"></div>
            <p>Loading Night Sky...</p>
        `;
        document.body.appendChild(loadingIndicator);
        
        // Remove loading indicator after page loads
        window.addEventListener('load', function() {
            setTimeout(() => {
                loadingIndicator.style.opacity = '0';
                setTimeout(() => {
                    loadingIndicator.remove();
                }, 500);
            }, 1000);
        });
    }
    
    // Add mobile-specific CSS classes
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
    
    // Handle safe area for notched devices
    function handleSafeArea() {
        const style = document.createElement('style');
        style.textContent = `
            .night-sky {
                padding-top: env(safe-area-inset-top);
                padding-bottom: env(safe-area-inset-bottom);
                padding-left: env(safe-area-inset-left);
                padding-right: env(safe-area-inset-right);
            }
        `;
        document.head.appendChild(style);
    }
    
    // Apply safe area handling for modern devices
    if (CSS.supports('padding-top: env(safe-area-inset-top)')) {
        handleSafeArea();
    }
});

// Add CSS for mobile loading indicator
const mobileStyles = `
    .mobile-loading {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 100%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    }
    
    .loading-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top: 3px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin-bottom: 20px;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .mobile-loading p {
        color: white;
        font-size: 16px;
        text-align: center;
    }
    
    .paused .falling-star,
    .paused .falling-star::before,
    .paused .falling-star::after {
        animation-play-state: paused;
    }
    
    .paused .stars {
        animation-play-state: paused;
    }
    
    .paused .content h1 {
        animation-play-state: paused;
    }
`;

// Inject mobile styles
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileStyles;
document.head.appendChild(styleSheet);
