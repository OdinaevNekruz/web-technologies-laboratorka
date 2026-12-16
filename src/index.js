// Меню (768px / 425px), якорные ссылки и закрытие по Escape
document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const closeBtn = document.getElementById('menuCloseBtn');
    const drawer = document.getElementById('navDrawer');
    const links = drawer.querySelectorAll('.nav-drawer__link');

    const setMenu = (open) => {
        drawer.classList.toggle('is-open', open);
        drawer.setAttribute('aria-hidden', String(!open));
        burgerBtn.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('is-menu-open', open);
        if (open) {
            closeBtn.focus();
        } else {
            burgerBtn.focus({ preventScroll: true });
        }
    };

    burgerBtn.addEventListener('click', () => setMenu(!drawer.classList.contains('is-open')));
    closeBtn.addEventListener('click', () => setMenu(false));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
            setMenu(false);
        }
    });

    // Переход по ссылке закрывает меню; прокрутку берёт на себя scroll-padding-top
    links.forEach((link) => link.addEventListener('click', () => setMenu(false)));

    // Меню нельзя оставить открытым при выходе на десктоп
    window.matchMedia('(min-width: 769px)').addEventListener('change', (e) => {
        if (e.matches && drawer.classList.contains('is-open')) {
            setMenu(false);
        }
    });

    // Формы пока без бэкенда — не перезагружаем страницу
    document.querySelectorAll('form').forEach((form) => {
        form.addEventListener('submit', (e) => e.preventDefault());
    });
});
