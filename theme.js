function initDarkMode() {
    const toggles = document.querySelectorAll('.dark-mode-toggle');
    if (!toggles.length) return;

    const authGate = document.getElementById('authGate');
    const appShell = document.getElementById('appShell');
    
    // Only init dark mode when appShell is visible (after login)
    if (appShell && appShell.style.display === 'none') return;

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedMode = localStorage.getItem('darkMode');
    const isDarkMode = savedMode ? savedMode === 'enabled' : prefersDark;

    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }

    const updateToggles = () => {
        const enabled = document.body.classList.contains('dark-mode');
        toggles.forEach((toggle) => {
            toggle.textContent = enabled ? '☀️' : '🌙';
        });
    };

    updateToggles();

    toggles.forEach((toggle) => {
        toggle.addEventListener('click', () => {
            const enabled = document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', enabled ? 'enabled' : 'disabled');
            updateToggles();
        });
    });
}

document.addEventListener('DOMContentLoaded', initDarkMode);
