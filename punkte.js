// The dot circle leaves its place at the top, travels down with the reader and docks in the footer.
(function () {
    var start = document.querySelector('.punkte');
    var ziel = document.querySelector('.punkte-ziel');
    var footer = document.querySelector('footer');
    if (!start || !ziel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var laeufer = start.cloneNode(true);
    laeufer.setAttribute('class', 'laeufer');
    document.body.appendChild(laeufer);

    var UEBERGANG = 300; // scroll distance in px for leaving the start and for docking

    function zwischen(a, b, t) { return a + (b - a) * t; }
    function begrenzt(t) { return Math.min(1, Math.max(0, t)); }
    function weich(t) { return t * t * (3 - 2 * t); }

    function zeichne() {
        var von = start.getBoundingClientRect();
        var nach = ziel.getBoundingClientRect();
        var breite = document.documentElement.clientWidth;
        var hoehe = window.innerHeight;
        var y = window.scrollY;
        var ende = document.documentElement.scrollHeight - hoehe;
        var abflug = von.top + y - 16; // the moment the dots reach the top of the screen
        var unterwegs = y > abflug && ende > abflug;

        start.style.visibility = unterwegs ? 'hidden' : '';
        laeufer.style.display = unterwegs ? 'block' : 'none';
        if (!unterwegs) return;

        var gesamt = begrenzt((y - abflug) / (ende - abflug));
        var los = weich(begrenzt((y - abflug) / UEBERGANG));
        var landen = weich(begrenzt((y - (ende - UEBERGANG)) / UEBERGANG));

        // While travelling: small, in the right margin, moving from the top to the bottom.
        var klein = breite < 768 ? 44 : 72;
        var rand = Math.max(4, ((breite - 1088) / 2 - klein) / 2);
        var wegX = breite - rand - klein / 2;
        var wegY = zwischen(16 + klein / 2, hoehe - 16 - klein / 2, gesamt);

        var x = zwischen(zwischen(von.left + von.width / 2, wegX, los), nach.left + nach.width / 2, landen);
        var mitteY = zwischen(zwischen(16 + von.height / 2, wegY, los), nach.top + nach.height / 2, landen);
        var groesse = zwischen(zwischen(von.width, klein, los), nach.width, landen);

        laeufer.style.width = von.width + 'px';
        laeufer.style.transform = 'translate(' + x + 'px, ' + mitteY + 'px) rotate(' + gesamt * 360 + 'deg) '
            + 'scale(' + groesse / von.width + ') translate(-50%, -50%)';
        laeufer.classList.toggle('auf-rot', mitteY > footer.getBoundingClientRect().top);
    }

    var geplant = false;
    function plane() {
        if (geplant) return;
        geplant = true;
        requestAnimationFrame(function () { geplant = false; zeichne(); });
    }

    window.addEventListener('scroll', plane, { passive: true });
    window.addEventListener('resize', plane);
    window.addEventListener('load', plane);
    plane();
}());
