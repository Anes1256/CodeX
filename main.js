// script.js
document.addEventListener('DOMContentLoaded', function () {
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Modal controls
  const contactBtn = document.getElementById('contactBtn');
  const modal = document.getElementById('contactModal');
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');

  function openModal(){
    modal.setAttribute('aria-hidden', 'false');
    // Prevent page scroll while modal open
    document.body.style.overflow = 'hidden';
    // focus the close button for accessibility
    modalClose.focus();
  }
  function closeModal(){
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    contactBtn.focus();
  }

  contactBtn.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);

  // close on Escape
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });

  // Intersection Observer for scroll animations (fade-up)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // optional: unobserve to avoid future triggers
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
});
