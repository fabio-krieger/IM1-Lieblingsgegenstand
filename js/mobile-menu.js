const menu = document.querySelector('#mobile-menu');
const menuOpener = document.querySelector('.menu-open');
const menuCloser = document.querySelector('.menu-close');
const mobileViewport = matchMedia('(width < 768px)');

// Ohne Dialog-Unterstützung bleiben die normale Navigation und der Footer sichtbar.
if (typeof menu?.showModal === 'function' && menuOpener && menuCloser) {
    menuOpener.hidden = false;
    document.documentElement.classList.add('mobile-nav-ready');

    menuOpener.addEventListener('click', () => {
        if (!mobileViewport.matches || menu.open) return;
        menu.showModal();
        menuOpener.setAttribute('aria-expanded', 'true');
        document.documentElement.classList.add('menu-is-open');
    });

    menuCloser.addEventListener('click', () => menu.close());

    menu.addEventListener('close', () => {
        if (menu.open) return;
        document.documentElement.classList.remove('menu-is-open');
        menuOpener.setAttribute('aria-expanded', 'false');
        if (mobileViewport.matches) {
            menuOpener.focus({preventScroll: true});
        } else {
            const desktopLink = document.querySelector('.mainnav [aria-current="page"], .footer-section [aria-current="page"]')
                || document.querySelector('.mainnav a');
            desktopLink?.focus({preventScroll: true});
        }
    });

    mobileViewport.addEventListener('change', event => {
        if (!event.matches && menu.open) menu.close();
    });
}
