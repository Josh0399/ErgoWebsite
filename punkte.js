// The dot circle has three places: the top, next to "Leistungen" and the footer.
// It is moved into the matching place and then hops there from where it was.
(function () {
    var punkte = document.querySelector('.punkte');
    var start = document.querySelector('.punkte-start');
    var leistungen = document.querySelector('.punkte-platz');
    var footer = document.querySelector('.punkte-ziel');
    if (!punkte || !start || !leistungen || !footer
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function gesuchterPlatz() {
        if (window.scrollY === 0) return start;
        if (footer.getBoundingClientRect().bottom <= window.innerHeight) return footer;
        if (leistungen.getBoundingClientRect().top < window.innerHeight * 0.85) return leistungen;
        return start;
    }

    function pruefe() {
        var platz = gesuchterPlatz();
        if (punkte.parentNode === platz) return;

        // Measure, move, measure again, then animate the difference.
        var vorher = punkte.getBoundingClientRect();
        var farbeVorher = getComputedStyle(punkte).fill;
        punkte.getAnimations().forEach(function (a) { a.cancel(); });
        punkte.classList.add('bewegt'); // keeps the intro from replaying after a move
        platz.appendChild(punkte);
        var nachher = punkte.getBoundingClientRect();

        // A far away start is pulled closer, so the hop is visible right away.
        var hoehe = window.innerHeight;
        var dy = Math.max(-hoehe, Math.min(hoehe, vorher.top - nachher.top));

        punkte.animate([
            {
                transform: 'translate(' + (vorher.left - nachher.left) + 'px, ' + dy + 'px) '
                    + 'scale(' + vorher.width / nachher.width + ')',
                fill: farbeVorher
            },
            { transform: 'none', fill: getComputedStyle(punkte).fill }
        ], { duration: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }

    window.addEventListener('scroll', pruefe, { passive: true });
    window.addEventListener('resize', pruefe);
    window.addEventListener('load', pruefe);
}());
