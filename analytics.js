(function () {
    function linkLocation(link) {
        var labeled = link.getAttribute('data-link-location');
        if (labeled !== null) return labeled;

        if (link.closest('header.global-nav')) return 'nav';
        if (link.closest('footer.site-footer')) return 'footer';

        var section = link.closest('section[id]');
        if (section && section.id) return section.id;

        return 'content';
    }

    // Capture runs before inline onclick="openAppStore(event)", which preventDefault()s the click.
    document.addEventListener('click', function (event) {
        try {
            var target = event.target;
            if (!target || target.nodeType !== 1) return;

            var link = target.closest('a[href]');
            if (!link) return;

            var resolved = new URL(link.href);
            if (resolved.host !== 'apps.apple.com') return;
            if (typeof window.gtag !== 'function') return;

            window.gtag('event', 'app_store_click', {
                link_location: linkLocation(link),
                page_path: location.pathname,
                link_url: link.href,
                transport_type: 'beacon'
            });
        } catch (e) {}
    }, true);
})();
