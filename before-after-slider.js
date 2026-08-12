/* ==========================================================================
   BeforeAfterSlider — Reusable Before/After image comparison component
   Vanilla JS · Pointer Events · No dependencies · 60fps dragging
   ==========================================================================
   Usage (JS):
     new BeforeAfterSlider(element, {
       beforeImage, afterImage,
       beforeLabel, afterLabel,
       hintText,
       initialPosition   // 0-100, default 50
     });

   Usage (declarative):
     <div data-before-after
          data-before-image="..."
          data-after-image="..."
          data-before-label="Öncesi"
          data-after-label="Sonrası"
           data-hint-text="..."
          data-initial="50"></div>
   ========================================================================== */
(function (global) {
  'use strict';

  var ARIA_LABEL = 'Sürükle ve karşılaştır';

  var ICON_LEFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  var ICON_RIGHT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function BeforeAfterSlider(root, options) {
    if (!root) return;
    var opts = options || {};

    var beforeImage = opts.beforeImage || root.getAttribute('data-before-image');
    var afterImage = opts.afterImage || root.getAttribute('data-after-image');
    if (!beforeImage || !afterImage) return;

    var beforeLabel = opts.beforeLabel || root.getAttribute('data-before-label') || '';
    var afterLabel = opts.afterLabel || root.getAttribute('data-after-label') || '';
    var hintText = opts.hintText || root.getAttribute('data-hint-text') || '';
    var initialPos = parseFloat(
      opts.initialPosition != null ? opts.initialPosition : (root.getAttribute('data-initial') || 50)
    );

    var self = this;
    var pos = clamp(initialPos, 0, 100);
    var raf = null;
    var dragging = false;
    var hintHidden = false;

    root.classList.add('before-after-slider');

    root.innerHTML =
      '<div class="ba-viewport">' +
        '<img class="ba-img ba-img-after" src="' + afterImage + '" alt="' + escapeAttr(afterLabel || afterImage) + '" loading="eager" decoding="async">' +
        '<div class="ba-before">' +
          '<img class="ba-img ba-img-before" src="' + beforeImage + '" alt="' + escapeAttr(beforeLabel || beforeImage) + '" loading="eager" decoding="async">' +
        '</div>' +
        '<div class="ba-divider">' +
          '<button type="button" class="ba-handle" role="slider" aria-label="' + escapeAttr(ARIA_LABEL) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pos) + '" tabindex="0">' +
            ICON_LEFT + ICON_RIGHT +
          '</button>' +
        '</div>' +
        (beforeLabel ? '<span class="ba-label ba-label-before">' + escapeAttr(beforeLabel) + '</span>' : '') +
        (afterLabel ? '<span class="ba-label ba-label-after">' + escapeAttr(afterLabel) + '</span>' : '') +
      '</div>' +
      (hintText ? '<div class="ba-hint" role="status">' + escapeAttr(hintText) + '</div>' : '');

    var viewport = root.querySelector('.ba-viewport');
    var beforeEl = root.querySelector('.ba-before');
    var dividerEl = root.querySelector('.ba-divider');
    var handleEl = root.querySelector('.ba-handle');
    var hintEl = root.querySelector('.ba-hint');

    function apply() {
      beforeEl.style.clipPath = 'inset(0 ' + (100 - pos) + '% 0 0)';
      dividerEl.style.left = pos + '%';
      handleEl.setAttribute('aria-valuenow', String(Math.round(pos)));
    }

    function scheduleApply() {
      if (raf) return;
      raf = global.requestAnimationFrame(function () {
        raf = null;
        apply();
      });
    }

    function setPos(value) {
      var target = clamp(value, 0, 100);
      if (target === pos) return;
      pos = target;
      scheduleApply();
    }

    function moveTo(clientX) {
      var rect = viewport.getBoundingClientRect();
      if (!rect.width) return;
      setPos(((clientX - rect.left) / rect.width) * 100);
    }

    function hideHint() {
      if (hintHidden) return;
      hintHidden = true;
      hintEl.classList.add('ba-hint--hidden');
    }

    function onPointerDown(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      hideHint();
      handleEl.classList.add('ba-dragging');
      viewport.classList.add('ba-dragging');
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
      moveTo(e.clientX);
      e.preventDefault();
    }

    function onPointerMove(e) {
      if (!dragging) return;
      moveTo(e.clientX);
      e.preventDefault();
    }

    function onPointerUp(e) {
      if (!dragging) return;
      dragging = false;
      handleEl.classList.remove('ba-dragging');
      viewport.classList.remove('ba-dragging');
      try { viewport.releasePointerCapture(e.pointerId); } catch (err) {}
    }

    function onKeyDown(e) {
      var step = e.shiftKey ? 10 : 5;
      var key = e.key;
      if (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'Home' || key === 'End') {
        hideHint();
      }
      if (key === 'ArrowLeft') { e.preventDefault(); setPos(pos - step); }
      else if (key === 'ArrowRight') { e.preventDefault(); setPos(pos + step); }
      else if (key === 'Home') { e.preventDefault(); setPos(0); }
      else if (key === 'End') { e.preventDefault(); setPos(100); }
    }

    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', onPointerUp);
    viewport.addEventListener('pointercancel', onPointerUp);
    handleEl.addEventListener('keydown', onKeyDown);
    root.addEventListener('dragstart', function (e) { e.preventDefault(); });

    // Initial paint without animation
    apply();

    this.setPosition = setPos;
    this.getPosition = function () { return pos; };
  }

  function escapeAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Declarative auto-init
  if (global.document) {
    global.document.addEventListener('DOMContentLoaded', function () {
      var nodes = global.document.querySelectorAll('[data-before-after]');
      for (var i = 0; i < nodes.length; i++) {
        new BeforeAfterSlider(nodes[i]);
      }
    });
  }

  global.BeforeAfterSlider = BeforeAfterSlider;
})(window);
