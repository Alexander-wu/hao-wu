(() => {
  const triggers = [...document.querySelectorAll('[data-degree-certificate]')];
  if (!triggers.length) return;
  const source = triggers[0].href;
  const alt = 'USTC degree certificate for Wu Hao, awarded on 18 June 2025: Master of Electronic and Information Engineering in Computer Technology.';
  const preview = document.createElement('aside');
  preview.id = 'degree-certificate-preview';
  preview.hidden = true;
  preview.setAttribute('role', 'dialog');
  preview.setAttribute('aria-labelledby', 'degree-preview-heading');
  preview.innerHTML = `<header class="degree-preview-header"><strong id="degree-preview-heading">USTC · Degree certificate</strong><button type="button" aria-label="Close certificate preview">×</button></header><button type="button" class="degree-preview-enlarge" aria-label="Enlarge degree certificate"><img width="976" height="1086" alt=""><span>Click to enlarge ↗</span></button>`;
  const dialog = document.createElement('dialog');
  dialog.id = 'degree-certificate-dialog';
  dialog.setAttribute('aria-labelledby', 'degree-certificate-heading');
  dialog.innerHTML = `<header class="figure-dialog-header"><h2 id="degree-certificate-heading">USTC · Degree certificate</h2><form method="dialog"><button type="submit" aria-label="Close degree certificate" autofocus>×</button></form></header><div class="degree-certificate-image"><img width="976" height="1086" alt=""></div><footer class="figure-dialog-caption"><a target="_blank" rel="noopener noreferrer">Open full-size image ↗</a></footer>`;
  dialog.querySelector('a').href = source;
  document.body.append(preview, dialog);
  const previewImage = preview.querySelector('img');
  const fullImage = dialog.querySelector('img');
  previewImage.alt = fullImage.alt = alt;
  const hover = matchMedia('(any-hover: hover)');
  let owner = null;
  let modalOwner = null;
  let hideTimer;
  let restoringFocus = false;

  function loadImage() {
    if (!previewImage.src) previewImage.src = source;
    if (!fullImage.src) fullImage.src = source;
  }
  function hidePreview() {
    clearTimeout(hideTimer);
    preview.hidden = true;
    if (owner && !dialog.open) owner.setAttribute('aria-expanded', 'false');
    owner = null;
  }
  function placePreview() {
    if (!owner || preview.hidden) return;
    const rect = owner.getBoundingClientRect();
    const edge = 12, gap = 8;
    const topLimit = Math.max(edge, (document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0) + gap);
    const above = rect.top - topLimit - gap;
    const below = innerHeight - rect.bottom - gap - edge;
    const useBelow = below >= 410 || below >= above;
    const available = Math.min(460, useBelow ? below : above);
    if (available < 140) { hidePreview(); return; }
    previewImage.style.maxHeight = `${available - 80}px`;
    const box = preview.getBoundingClientRect();
    const left = Math.max(edge, Math.min(rect.left, document.documentElement.clientWidth - box.width - edge));
    const top = useBelow ? rect.bottom + gap : rect.top - gap - box.height;
    preview.style.left = `${left}px`;
    preview.style.top = `${Math.max(topLimit, top)}px`;
  }
  function showPreview(trigger) {
    if (dialog.open || restoringFocus) return;
    clearTimeout(hideTimer);
    if (owner && owner !== trigger) owner.setAttribute('aria-expanded', 'false');
    owner = trigger;
    loadImage();
    preview.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    placePreview();
  }
  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (preview.matches(':hover') || preview.contains(document.activeElement) || owner?.matches(':hover, :focus-visible')) return;
      hidePreview();
    }, 220);
  }
  function openCertificate(trigger) {
    modalOwner = trigger;
    hidePreview();
    loadImage();
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
  }
  function restoreFocus(trigger) {
    if (!trigger) return;
    restoringFocus = true;
    trigger.focus({preventScroll: true});
    restoringFocus = false;
  }
  triggers.forEach(trigger => {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', 'degree-certificate-preview degree-certificate-dialog');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', `${trigger.textContent} — view USTC degree certificate`);
    trigger.addEventListener('pointerenter', event => {
      if (hover.matches && event.pointerType !== 'touch') showPreview(trigger);
    });
    trigger.addEventListener('pointerleave', scheduleHide);
    trigger.addEventListener('focus', () => { if (trigger.matches(':focus-visible')) showPreview(trigger); });
    trigger.addEventListener('blur', scheduleHide);
    trigger.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openCertificate(trigger);
    });
  });
  preview.addEventListener('pointerenter', () => clearTimeout(hideTimer));
  preview.addEventListener('pointerleave', scheduleHide);
  preview.addEventListener('focusout', scheduleHide);
  preview.querySelector('.degree-preview-enlarge').addEventListener('click', () => { if (owner) openCertificate(owner); });
  preview.querySelector('.degree-preview-header button').addEventListener('click', () => {
    const trigger = owner;
    hidePreview();
    restoreFocus(trigger);
  });
  dialog.addEventListener('close', () => {
    modalOwner?.setAttribute('aria-expanded', 'false');
    hidePreview();
    restoreFocus(modalOwner);
    modalOwner = null;
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || preview.hidden) return;
    const trigger = owner;
    const focusedInside = preview.contains(document.activeElement);
    hidePreview();
    if (focusedInside) restoreFocus(trigger);
  });
  document.addEventListener('pointerdown', event => {
    if (!preview.hidden && !preview.contains(event.target) && !triggers.some(trigger => trigger.contains(event.target))) hidePreview();
  });
  previewImage.addEventListener('load', placePreview);
  window.addEventListener('resize', hidePreview);
  window.addEventListener('scroll', hidePreview, {capture: true, passive: true});
  document.addEventListener('visibilitychange', () => { if (document.hidden) hidePreview(); });
})();
