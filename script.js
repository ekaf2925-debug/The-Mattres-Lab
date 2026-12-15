// THE MATTRESS LAB — INTERACTIONS
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

// Tahun footer otomatis
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Tandai gambar yang belum tersedia agar mudah diketahui saat proses pengisian aset.
document.querySelectorAll('img').forEach((img) => {
  img.addEventListener('error', () => {
    img.classList.add('image-missing');
    img.alt = 'Tambahkan file: ' + img.getAttribute('src');
  });
});


// Full preview untuk SEMUA foto di halaman (bukan hanya OEM).
const lightbox = document.getElementById('imageLightbox');
const lightboxImage = lightbox?.querySelector('.lightbox-image');
const lightboxClose = lightbox?.querySelector('.lightbox-close');
let lastPreviewTrigger = null;

function openLightbox(image) {
  if (!image || !lightbox || !lightboxImage) return;
  lastPreviewTrigger = image.closest('button, a') || image;
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt || 'Pratinjau foto ukuran penuh';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lightbox-active');
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.classList.remove('lightbox-active');
  if (lastPreviewTrigger && typeof lastPreviewTrigger.focus === 'function') {
    lastPreviewTrigger.focus();
  }
}

// Event delegation: semua foto di dalam <main> otomatis bisa dibuka.
const pageMain = document.querySelector('main');
pageMain?.addEventListener('click', (event) => {
  if (event.target.closest('.lightbox')) return;
  const image = event.target.closest('img');
  if (!image || image.classList.contains('lightbox-image')) return;
  openLightbox(image);
});

// Dukungan keyboard untuk foto yang difokuskan.
pageMain?.querySelectorAll('img:not(.lightbox-image)').forEach((image) => {
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  image.setAttribute('aria-label', image.alt
    ? `Perbesar foto: ${image.alt}`
    : 'Perbesar foto');
  image.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLightbox(image);
    }
  });
});

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox || event.target === lightboxImage || event.target === lightboxClose) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox?.classList.contains('open')) closeLightbox();
});
