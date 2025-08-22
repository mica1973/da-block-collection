export default function decorate(block) {
  const slides = [...block.children];
  if (slides.length === 0) return;

  let current = 0;

  slides.forEach((slide, i) => {
    slide.classList.add('video-carousel-hero-slide');
    slide.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');

    const link = slide.querySelector('a[href]');
    if (link) {
      const video = document.createElement('video');
      video.setAttribute('playsinline', '');
      video.setAttribute('muted', '');
      video.setAttribute('loop', '');
      video.setAttribute('autoplay', '');
      video.src = link.href;
      link.parentElement.remove();
      slide.prepend(video);
    }
  });

  if (slides.length < 2) return;

  const nav = document.createElement('div');
  nav.className = 'video-carousel-hero-nav';
  nav.innerHTML = '<button type="button" class="prev" aria-label="Previous"></button>'
    + '<button type="button" class="next" aria-label="Next"></button>';
  block.append(nav);

  const show = (idx) => {
    slides[current].setAttribute('aria-hidden', 'true');
    current = (idx + slides.length) % slides.length;
    slides[current].setAttribute('aria-hidden', 'false');
  };

  nav.querySelector('.prev').addEventListener('click', () => show(current - 1));
  nav.querySelector('.next').addEventListener('click', () => show(current + 1));
}