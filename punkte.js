// The dot circle has four places: the top, next to "Leistungen", next to "Kontakt" and the footer.
// It is moved into the matching place and then hops there from where it was.
(function () {
    var punkte = document.querySelector('.punkte');
    var start = document.querySelector('.punkte-start');
    var leistungen = document.querySelector('#leistungen .punkte-platz');
    var mobil = window.matchMedia('(max-width: 55.99rem)');
    var kontakt = document.querySelector('#kontakt .punkte-platz');
    var footer = document.querySelector('.punkte-ziel');
    if (!punkte || !start || !leistungen || !kontakt || !footer
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function gesuchterPlatz() {
        if (window.scrollY === 0) return start;
        // 2px tolerance: zoomed browsers report fractional scroll positions.
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) return footer;
        if (leistungen.getBoundingClientRect().top <= 16
            || kontakt.getBoundingClientRect().top < window.innerHeight * 0.5) return kontakt;
        if (leistungen.getBoundingClientRect().top < window.innerHeight * 0.85) return leistungen;
        return start;
    }

    function pruefe() {
        // On narrow screens nothing moves: CSS shows still dots next to the headings.
        if (mobil.matches) {
            if (punkte.parentNode !== start) start.appendChild(punkte);
            return;
        }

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
        ], { duration: 1100, easing: 'ease-in-out' });
    }

    window.addEventListener('scroll', pruefe, { passive: true });
    window.addEventListener('resize', pruefe);
    window.addEventListener('load', pruefe);
}());
