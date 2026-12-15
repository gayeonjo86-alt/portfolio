const workItems = document.querySelectorAll('.work-item');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

// Preserve the heading as accessible text while revealing letters in place.
const title = document.querySelector('.cover-title');
const titleText = title.querySelector('span');
if (!motionPreference.matches && !document.documentElement.classList.contains('has-portfolio-intro')) {
  const text = titleText.textContent;
  title.setAttribute('aria-label', text);
  titleText.setAttribute('aria-hidden', 'true');
  titleText.replaceChildren(...Array.from(text, (character, index) => {
    const letter = document.createElement('span');
    letter.className = 'type-character';
    letter.textContent = character;
    letter.style.setProperty('--type-delay', `${0.2 + index * 0.12}s`);
    return letter;
  }));
}

// Reveal About copy by line or row so each part enters from below on its own.
if ('IntersectionObserver' in window) {
  const profileText = document.querySelectorAll(
    '.profile-identity > *, .profile-portrait, .profile-contact, ' +
    '.profile .group-title, .profile .group-copy, .profile .group-category, .project-list > .project'
  );
  const profileObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else if (entry.boundingClientRect.top >= entry.rootBounds.bottom) {
        entry.target.classList.remove('is-visible');
      }
    }
  }, { rootMargin: '0px 0px -24px 0px', threshold: 0.15 });

  for (const element of profileText) {
    element.classList.add('profile-rise');
    profileObserver.observe(element);
  }
}

// Keep the existing entrance for the works heading and footer.
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const risingElements = document.querySelectorAll('.works-heading, .works-footer');
  const riseObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.animate([
        { opacity: 0, transform: 'translateY(48px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  risingElements.forEach(element => riseObserver.observe(element));
}

// Each project responds continuously to its position in the viewport.
if (!motionPreference.matches) {
  document.documentElement.classList.add('motion-works');
  let ticking = false;
  const updateWorks = () => {
    const height = window.innerHeight;
    workItems.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (height - rect.top) / (height * 0.9)));
      const drift = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - height / 2) / height));
      item.style.setProperty('--reveal', (100 - progress * 100).toFixed(2) + '%');
      item.style.setProperty('--drift', (drift * (index % 2 ? -32 : 32)).toFixed(1) + 'px');
      item.style.setProperty('--picture-drift', (drift * 38).toFixed(1) + 'px');
    });
    ticking = false;
  };
  const schedule = () => { if (!ticking) { requestAnimationFrame(updateWorks); ticking = true; } };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  updateWorks();
}

// Animate each whole image into place, without masking or resizing the artwork.
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const picture = entry.target.querySelector('.work-picture');
      const caption = entry.target.querySelector('.work-caption');
      const direction = Array.from(workItems).indexOf(entry.target) % 2 ? -1 : 1;
      picture.animate([
        { opacity: 0, translate: `${direction * 100}px 45px` },
        { opacity: 1, translate: '0 0' }
      ], { duration: 1150, easing: 'cubic-bezier(.16,1,.3,1)' });
      caption.animate([
        { opacity: 0, translate: `0 40px` },
        { opacity: 1, translate: '0 0' }
      ], { duration: 950, delay: 120, easing: 'cubic-bezier(.16,1,.3,1)' });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  workItems.forEach(item => revealObserver.observe(item));
}

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.site-menu');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  menu.hidden = !open;
});
menu.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '메뉴 열기');
  }
});
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    menu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '메뉴 열기');
    menuToggle.focus();
  }
});

const viewer = document.querySelector('.work-viewer');
const viewerTitle = viewer.querySelector('h2');
const viewerImage = viewer.querySelector('img');
const viewerCaption = viewer.querySelector('.viewer-caption');

for (const card of document.querySelectorAll('button.work-card')) {
  card.addEventListener('click', () => {
    const image = card.querySelector('img');
    viewerTitle.textContent = card.querySelector('.work-name').textContent;
    viewerCaption.textContent = card.querySelector('.work-category').textContent;
    viewerImage.src = image.src;
    viewerImage.style.maxWidth = image.naturalWidth ? `${image.naturalWidth}px` : "100%";
    viewerImage.alt = image.alt;
    viewer.showModal();
  });
}
viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

function addCursorTrail() {
  const main = document.querySelector('main');
  const intro = document.querySelector('.portfolio-intro');
  const trail = document.createElement('div');
  trail.className = 'portfolio-cursor-trail';
  trail.setAttribute('aria-hidden', 'true');
  const marks = Array.from(')○–•)○–•', (glyph, index) => {
    const element = document.createElement('span');
    element.textContent = glyph;
    trail.append(element);
    return { element, x: 0, y: 0, scale: 1 - index * .055, opacity: .86 - index * .08 };
  });
  document.body.append(trail);

  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let movedAt = 0;
  let previousFrame = 0;

  function hide() {
    cancelAnimationFrame(frame);
    frame = 0;
    for (const { element } of marks) element.style.opacity = 0;
  }

  function draw(now) {
    const fade = 1 - Math.max(0, (now - movedAt - 55) / 320);
    if (fade <= 0) {
      hide();
      return;
    }

    const elapsed = Math.max(0, Math.min(50, now - previousFrame));
    const follow = 1 - Math.exp(-elapsed / 38);
    previousFrame = now;
    let leaderX = pointerX;
    let leaderY = pointerY;

    for (const mark of marks) {
      const dx = leaderX - mark.x;
      const dy = leaderY - mark.y;
      const distance = Math.hypot(dx, dy);
      const amount = Math.max(follow, 1 - 21 / Math.max(1, distance));
      mark.x += dx * amount;
      mark.y += dy * amount;
      mark.element.style.transform =
        `translate3d(${mark.x}px, ${mark.y}px, 0) translate(-50%, -50%) scale(${mark.scale})`;
      mark.element.style.opacity = fade * mark.opacity * Math.min(1, distance / 14);
      leaderX = mark.x;
      leaderY = mark.y;
    }

    frame = requestAnimationFrame(draw);
  }

  main.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || motionPreference.matches || !intro.hidden ||
        !event.target.closest('.cover, .profile') ||
        event.target.closest('a, button, .cover-title, .cover-author, .cover-discipline')) {
      hide();
      return;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;
    movedAt = performance.now();
    if (!frame) {
      for (const mark of marks) {
        mark.x = pointerX;
        mark.y = pointerY;
      }
      previousFrame = movedAt;
      frame = requestAnimationFrame(draw);
    }
  }, { passive: true });

  main.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('scroll', hide, { passive: true });
  motionPreference.addEventListener('change', hide);
}

addCursorTrail();
