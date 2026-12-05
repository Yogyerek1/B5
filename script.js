const buttons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const targetId = button.dataset.target;

        buttons.forEach((btn) => btn.classList.remove('active-btn'));
        button.classList.add('active-btn');

        pages.forEach((page) => page.classList.remove('active-page'));
        document.getElementById(targetId).classList.add('active-page');
    });
});