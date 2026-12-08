const themeButtons = document.querySelectorAll('[data-theme-toggle]');

function applyTheme(theme) {
    document.body.dataset.theme = theme;
    const dark = theme === 'dark';
    for (const button of themeButtons) {
        button.querySelector('img').src = dark ? 'img/icon-darkmode.svg' : 'img/icon-lightmode.svg';
        button.querySelector('span').textContent = dark ? 'Dunkel' : 'Hell';
        button.setAttribute('aria-label', dark ? 'Farbschema: Dunkel. Zu Hell wechseln.' : 'Farbschema: Hell. Zu Dunkel wechseln.');
    }
}

let initialTheme = 'dark'; // Standard ohne gespeicherte Auswahl.
try {
    if (localStorage.getItem('theme') === 'light') initialTheme = 'light';
} catch {
    // Je nach Browser kann localStorage beim lokalen Öffnen gesperrt sein.
}
applyTheme(initialTheme);

for (const button of themeButtons) {
    button.addEventListener('click', () => {
        const theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(theme);
        try {
            localStorage.setItem('theme', theme);
        } catch {
            // Der Wechsel funktioniert auch ohne Speicherung.
        }
    });
}
