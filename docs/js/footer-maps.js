/* Match the citation map to the visitor provider's complete, natural widget. */
(function () {
  'use strict';

  document.querySelectorAll('.footer-widgets.footer-maps').forEach(function (footer) {
    var embed = footer.querySelector('.visitor-map-embed');
    var citation = footer.querySelector('.citation-map-frame');
    if (!embed || !citation) return;

    var widget = null;
    var appliedScale = 1;
    var lastHeight = 0;
    var queued = false;
    var resizeObserver = typeof ResizeObserver === 'function'
      ? new ResizeObserver(schedule)
      : null;

    function schedule() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(syncFrames);
    }

    function syncFrames() {
      queued = false;
      var current = embed.querySelector('#mapmyvisitors-widget');
      if (current !== widget) {
        if (widget && resizeObserver) resizeObserver.unobserve(widget);
        widget = current;
        appliedScale = 1;
        if (widget && resizeObserver) resizeObserver.observe(widget);
      }
      if (!widget) return;

      var availableWidth = embed.getBoundingClientRect().width;
      var bounds = widget.getBoundingClientRect();
      // Bounds include our previous transform; divide it out to retain the
      // provider's fractional pixel height, including both statistics rows.
      var naturalWidth = bounds.width / appliedScale;
      var naturalHeight = bounds.height / appliedScale;
      if (!(availableWidth > 0 && naturalWidth > 0 && naturalHeight > 0)) return;

      var scale = availableWidth / naturalWidth;
      if (Math.abs(scale - 1) < 0.00001) scale = 1;
      var transform = scale === 1 ? 'none' : 'scale(' + scale + ')';
      if (widget.style.transform !== transform) widget.style.transform = transform;
      appliedScale = scale;

      var height = naturalHeight * scale;
      if (Math.abs(height - lastHeight) > 0.01) {
        footer.style.setProperty('--footer-map-height', height + 'px');
        lastHeight = height;
      }
    }

    if (resizeObserver) resizeObserver.observe(embed);
    if (typeof MutationObserver === 'function') {
      // The provider inserts its widget asynchronously. Observe additions,
      // not style attributes, so our transforms never feed back into this.
      new MutationObserver(schedule).observe(embed, { childList: true, subtree: true });
    }
    window.addEventListener('resize', schedule, { passive: true });
    schedule();
  });
}());
