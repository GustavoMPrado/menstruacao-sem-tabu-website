document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', id);
    }
  });
});

const faq = document.querySelector('.faq');
if (faq) {
  faq.addEventListener('toggle', e => {
    if (e.target.tagName.toLowerCase() !== 'details' || !e.target.open) return;
    faq.querySelectorAll('details[open]').forEach(d => {
      if (d !== e.target) d.open = false;
    });
  });

  if (!faq.querySelector('details[open]')) {
    const first = faq.querySelector('details');
    if (first) first.open = true;
  }
}

(function markActiveNav() {
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('header nav a').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === path) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });
})();

(() => {
  const lb = document.getElementById('lightbox');
  if (!lb) return;

  const imgEl = lb.querySelector('.lightbox__img');
  const captionEl = lb.querySelector('.lightbox__caption');
  const closeBtn = lb.querySelector('.lightbox__close');

  document.addEventListener('click', e => {
    const t = e.target;
    if (t && t.matches('.grid-galeria img')) {
      const full = t.getAttribute('data-full') || t.src;
      imgEl.src = full;
      imgEl.alt = t.alt || '';
      captionEl.textContent = t.alt || '';
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });

  function closeLB() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    imgEl.src = '';
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeLB);
  lb.addEventListener('click', e => {
    if (e.target === lb) closeLB();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLB();
  });
})();

document.querySelectorAll('[data-carousel]').forEach(carousel => {
  const track = carousel.querySelector('.carousel__track');
  const slides = Array.from(track.children);
  const nextBtn = carousel.querySelector('.next');
  const prevBtn = carousel.querySelector('.prev');
  const dotsNav = carousel.querySelector('.carousel__dots');

  let currentIndex = 0;
  let viewportWidth = 0;

  dotsNav.innerHTML = '';
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    if (i === 0) b.classList.add('active');
    b.addEventListener('click', () => goTo(i));
    dotsNav.appendChild(b);
  });

  const dots = Array.from(dotsNav.children);

  function measure() {
    viewportWidth = carousel.clientWidth;
    slides.forEach(s => {
      s.style.width = `${viewportWidth}px`;
    });
    update();
  }

  function update() {
    track.style.transform = `translateX(${-currentIndex * viewportWidth}px)`;
    dots.forEach(d => d.classList.remove('active'));
    dots[currentIndex].classList.add('active');
  }

  function goTo(i) {
    currentIndex = (i + slides.length) % slides.length;
    update();
  }

  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));
  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));

  const ro = new ResizeObserver(measure);
  ro.observe(carousel);

  measure();
});
