const init = () => {
    const toggles = document.querySelectorAll('.nav-toggle');

    toggles.forEach((toggle) => {
        const controlsId = toggle.getAttribute('aria-controls');
        const menu = document.getElementById(controlsId);

        if (!menu) {
            return;
        }

        const focusableSelector = 'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])';
        let isListening = false;

        const closeMenu = (restoreFocus = true) => {
            menu.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            if (isListening) {
                document.removeEventListener('click', handleOutsideClick);
                document.removeEventListener('keydown', handleKeydown);
                isListening = false;
            }
            if (restoreFocus) {
                toggle.focus();
            }
        };

        const handleKeydown = (event) => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        };

        const handleOutsideClick = (event) => {
            if (!menu.contains(event.target) && !toggle.contains(event.target)) {
                closeMenu();
            }
        };

        toggle.addEventListener('click', (event) => {
            event.stopPropagation();
            const isOpen = menu.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));

            if (isOpen) {
                const firstFocusable = menu.querySelector(focusableSelector);
                if (firstFocusable) {
                    firstFocusable.focus();
                }
                if (!isListening) {
                    document.addEventListener('click', handleOutsideClick);
                    document.addEventListener('keydown', handleKeydown);
                    isListening = true;
                }
            } else {
                closeMenu();
            }
        });

        menu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                closeMenu(false);
            });
        });

        const handleResize = () => {
            if (window.matchMedia('(min-width: 769px)').matches) {
                closeMenu(false);
            }
        };

        window.addEventListener('resize', handleResize);
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
