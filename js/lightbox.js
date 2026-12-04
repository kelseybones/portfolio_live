/* Click any case-study image to view it larger. Close: top-right button, Esc, or click outside the image. */
(function () {
  if (window.__kbLightbox) return;
  window.__kbLightbox = true;
  var SEL = '.cs-fig img';
  var css = '' +
    '.cs-fig img{cursor:zoom-in}' +
    '.cs-fig img:focus-visible{outline:3px solid #1A1A1F;outline-offset:3px}' +
    '.kb-lb{position:fixed;inset:0;z-index:1000;display:none;overflow:auto;box-sizing:border-box;padding:72px clamp(12px,3vw,40px) 32px;background:rgba(26,26,31,0.92);cursor:zoom-out;overscroll-behavior:contain}' +
    '.kb-lb.kb-open{display:flex}' +
    '.kb-lb img{display:block;margin:auto;max-width:100%;height:auto;background:#fff;border-radius:8px;cursor:default}' +
    '.kb-lb-close{position:fixed;top:16px;right:16px;z-index:1001;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:#F0EDE6;color:#1A1A1F;cursor:pointer;padding:0}' +
    '.kb-lb-close:hover{background:#fff}' +
    '.kb-lb-close:focus-visible{outline:3px solid #fff;outline-offset:3px}' +
    '@media (prefers-reduced-motion:no-preference){.kb-lb.kb-open{animation:kbfade .15s ease-out}@keyframes kbfade{from{opacity:0}to{opacity:1}}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var box, big, btn, last;
  function build() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'kb-lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Enlarged image');
    big = document.createElement('img');
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'kb-lb-close';
    btn.setAttribute('aria-label', 'Close enlarged image');
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    box.appendChild(big);
    box.appendChild(btn);
    box.addEventListener('click', function (e) { if (e.target !== big) close(); });
    document.body.appendChild(box);
  }
  function open(img) {
    build();
    last = document.activeElement;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    box.classList.add('kb-open');
    box.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    btn.focus();
  }
  function close() {
    if (!box || !box.classList.contains('kb-open')) return;
    box.classList.remove('kb-open');
    big.removeAttribute('src');
    document.documentElement.style.overflow = '';
    if (last && last.focus) last.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if (t) { e.preventDefault(); open(t); }
  });
  document.addEventListener('keydown', function (e) {
    var isOpen = box && box.classList.contains('kb-open');
    if (isOpen) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Tab') { e.preventDefault(); btn.focus(); }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.matches && e.target.matches(SEL)) {
      e.preventDefault(); open(e.target);
    }
  });
  function enhance() {
    var list = document.querySelectorAll(SEL);
    for (var i = 0; i < list.length; i++) {
      var im = list[i];
      if (im.getAttribute('tabindex') === null) {
        im.setAttribute('tabindex', '0');
        im.setAttribute('role', 'button');
        im.setAttribute('aria-label', 'View larger: ' + (im.alt || 'image'));
      }
    }
  }
  enhance();
  if (window.MutationObserver) new MutationObserver(enhance).observe(document.documentElement, { childList: true, subtree: true });
})();
