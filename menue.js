// Burger menu for narrow screens. Without this script the links simply stay visible.
(function () {
    var kopf = document.querySelector('.kopf');
    var knopf = document.querySelector('.menue-knopf');
    var links = document.querySelector('.menue-links');
    if (!kopf || !knopf || !links) return;

    function setze(offen) {
        knopf.setAttribute('aria-expanded', offen);
        links.classList.toggle('offen', offen);
    }

    kopf.classList.add('mit-menue');
    knopf.addEventListener('click', function () {
        setze(knopf.getAttribute('aria-expanded') !== 'true');
    });
    links.addEventListener('click', function (e) {
        if (e.target.closest('a')) setze(false);
    });
    // Tapping or tabbing outside closes the menu, so it never covers what is in use.
    document.addEventListener('pointerdown', function (e) {
        if (!knopf.contains(e.target) && !links.contains(e.target)) setze(false);
    });
    document.addEventListener('focusin', function (e) {
        if (!knopf.contains(e.target) && !links.contains(e.target)) setze(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && knopf.getAttribute('aria-expanded') === 'true') {
            setze(false);
            knopf.focus();
        }
    });
}());
