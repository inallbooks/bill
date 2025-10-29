// =========================== THEME MANAGEMENT ===========================

/**
 * Available themes configuration
 */
const THEMES = {
    // Dark Themes
    'dark': { name: 'Ocean Blue', category: 'dark' },
    'dark-purple': { name: 'Purple Night', category: 'dark' },
    'dark-green': { name: 'Forest Emerald', category: 'dark' },
    'dark-orange': { name: 'Sunset Orange', category: 'dark' },
    'dark-pink': { name: 'Rose Pink', category: 'dark' },
    // Light Themes
    'light': { name: 'Sky Blue', category: 'light' },
    'light-purple': { name: 'Lavender', category: 'light' },
    'light-green': { name: 'Mint Fresh', category: 'light' },
    'light-orange': { name: 'Peach', category: 'light' },
    'light-pink': { name: 'Cherry Blossom', category: 'light' }
};

/**
 * Initialize theme system
 */
function initTheme() {
    // Get saved theme from localStorage or default to 'dark'
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    // Apply the saved theme
    applyTheme(savedTheme);
    
    // Update UI to reflect current theme
    updateThemeUI(savedTheme);
}

/**
 * Apply theme to the document
 * @param {string} theme - Theme identifier
 */
function applyTheme(theme) {
    const root = document.documentElement;
    
    // Debug log
    console.log('Applying theme:', theme);
    
    // Remove all theme attributes first
    root.removeAttribute('data-theme');
    
    // Apply new theme if it's not the default dark
    if (theme !== 'dark') {
        root.setAttribute('data-theme', theme);
        console.log('Theme attribute set to:', theme);
        console.log('HTML element data-theme:', root.getAttribute('data-theme'));
    } else {
        console.log('Using default dark theme (no attribute)');
    }
    
    // Save to localStorage
    localStorage.setItem('theme', theme);
    console.log('Theme saved to localStorage:', theme);
    
    // Check if CSS variables are being applied
    const computedStyle = getComputedStyle(root);
    const primaryColor = computedStyle.getPropertyValue('--primary').trim();
    const backgroundColor = computedStyle.getPropertyValue('--background').trim();
    console.log('CSS Variables after theme change:');
    console.log('  --primary:', primaryColor);
    console.log('  --background:', backgroundColor);
}

/**
 * Set theme and update UI
 * @param {string} theme - Theme identifier
 */
function setTheme(theme) {
    console.log('setTheme called with:', theme);
    
    // Validate theme
    if (!THEMES[theme]) {
        console.error(`Invalid theme: ${theme}`);
        return;
    }
    
    console.log('Theme validated:', THEMES[theme].name);
    
    // Apply the theme
    applyTheme(theme);
    
    // Update UI
    updateThemeUI(theme);
    
    // Show notification (check if function exists)
    const themeName = THEMES[theme].name;
    if (typeof showNotification === 'function') {
        showNotification('success', `Theme changed to ${themeName}`);
    } else {
        console.log('Theme changed to:', themeName);
    }
}

/**
 * Update theme cards UI to reflect current selection
 * @param {string} currentTheme - Current theme identifier
 */
function updateThemeUI(currentTheme) {
    // Get all theme cards
    const themeCards = document.querySelectorAll('.theme-card-compact');
    
    if (!themeCards.length) return;
    
    // Update each card
    themeCards.forEach(card => {
        const cardTheme = card.dataset.theme;
        const badge = card.querySelector('.theme-badge-compact');
        
        // Remove active class from all
        card.classList.remove('active');
        
        // Add active class to current theme
        if (cardTheme === currentTheme) {
            card.classList.add('active');
            
            // Update badge
            if (badge) {
                badge.classList.add('current-badge');
                badge.innerHTML = '<i class="ph ph-check-circle"></i> Current';
            }
        } else {
            // Remove current badge from others
            if (badge) {
                badge.classList.remove('current-badge');
                badge.textContent = '';
            }
        }
    });
}

/**
 * Toggle between dark and light themes
 */
function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    const currentCategory = THEMES[currentTheme].category;
    
    // Toggle to opposite category's default theme
    const newTheme = currentCategory === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

/**
 * Get current theme
 * @returns {string} Current theme identifier
 */
function getCurrentTheme() {
    return localStorage.getItem('theme') || 'dark';
}

/**
 * Get current theme category (dark/light)
 * @returns {string} Theme category
 */
function getCurrentThemeCategory() {
    const currentTheme = getCurrentTheme();
    return THEMES[currentTheme]?.category || 'dark';
}

// =========================== INITIALIZATION ===========================

// Initialize theme when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
} else {
    // DOM is already loaded
    initTheme();
}

// Export functions for global use
window.setTheme = setTheme;
window.toggleTheme = toggleTheme;
window.getCurrentTheme = getCurrentTheme;
window.getCurrentThemeCategory = getCurrentThemeCategory;

// =========================== SETTINGS PAGE SPECIFIC ===========================

/**
 * Add click handlers to theme cards
 */
function initThemeCardInteractions() {
    const themeCards = document.querySelectorAll('.theme-card-compact');
    
    console.log('Initializing theme card interactions, found', themeCards.length, 'cards');
    
    themeCards.forEach(card => {
        const theme = card.dataset.theme;
        console.log('Setting up click handler for theme:', theme);
        
        // Click anywhere on card to select theme
        card.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Card clicked, theme:', theme);
            if (theme) {
                setTheme(theme);
            }
        });
        
        // Add hover effect enhancement
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('active')) {
                card.style.transform = '';
            }
        });
    });
}

// Initialize card interactions - run on all pages (it will only work where cards exist)
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, checking for theme cards...');
    // Small delay to ensure DOM is fully ready
    setTimeout(() => {
        initThemeCardInteractions();
    }, 100);
});

// =========================== KEYBOARD SHORTCUTS ===========================

/**
 * Handle keyboard shortcuts for theme switching
 */
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Shift + T to toggle between dark/light
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        toggleTheme();
    }
    
    // Ctrl/Cmd + Shift + 1-5 for quick theme selection (dark themes)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        const themeIndex = parseInt(e.key) - 1;
        const darkThemes = ['dark', 'dark-purple', 'dark-green', 'dark-orange', 'dark-pink'];
        setTheme(darkThemes[themeIndex]);
    }
    
    // Ctrl/Cmd + Shift + 6-0 for quick theme selection (light themes)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key >= '6' && e.key <= '9') {
        e.preventDefault();
        const themeIndex = parseInt(e.key) - 6;
        const lightThemes = ['light', 'light-purple', 'light-green', 'light-orange', 'light-pink'];
        setTheme(lightThemes[themeIndex]);
    }
});

// =========================== SYSTEM PREFERENCE DETECTION (Optional) ===========================

/**
 * Detect system color scheme preference
 * Note: This is optional and won't override user's saved preference
 */
function detectSystemTheme() {
    if (window.matchMedia && !localStorage.getItem('theme')) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const systemTheme = prefersDark ? 'dark' : 'light';
        
        // Only apply if user hasn't set a preference
        if (!localStorage.getItem('theme')) {
            applyTheme(systemTheme);
            updateThemeUI(systemTheme);
        }
    }
}

// Listen for system theme changes (optional)
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        // Only auto-switch if user hasn't manually set a theme
        if (!localStorage.getItem('theme-user-set')) {
            const newTheme = e.matches ? 'dark' : 'light';
            applyTheme(newTheme);
            updateThemeUI(newTheme);
        }
    });
}

// =========================== UTILITY FUNCTIONS ===========================

/**
 * Reset theme to default (dark)
 */
function resetTheme() {
    localStorage.removeItem('theme');
    localStorage.removeItem('theme-user-set');
    applyTheme('dark');
    updateThemeUI('dark');
    showNotification('info', 'Theme reset to default');
}

/**
 * Get all available themes
 * @returns {object} Themes configuration
 */
function getAvailableThemes() {
    return THEMES;
}

/**
 * Get themes by category
 * @param {string} category - Theme category ('dark' or 'light')
 * @returns {array} Array of theme identifiers
 */
function getThemesByCategory(category) {
    return Object.keys(THEMES).filter(theme => THEMES[theme].category === category);
}

// Export additional utility functions
window.resetTheme = resetTheme;
window.getAvailableThemes = getAvailableThemes;
window.getThemesByCategory = getThemesByCategory;

// =========================== DEBUG INFO (Development Only) ===========================

// Log current theme info in console (can be removed in production)
console.log('🎨 Multi-Theme System Initialized');
console.log('Current Theme:', getCurrentTheme());
console.log('Available Themes:', Object.keys(THEMES).length);
console.log('Categories:', ['dark', 'light']);
console.log('Keyboard Shortcuts:');
console.log('  - Ctrl/Cmd + Shift + T: Toggle dark/light');
console.log('  - Ctrl/Cmd + Shift + 1-5: Dark themes');
console.log('  - Ctrl/Cmd + Shift + 6-9: Light themes');