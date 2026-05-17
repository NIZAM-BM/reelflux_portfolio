// VIDEO & IMAGE MODAL
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');
  const modalVideo = document.getElementById('modalVideo');
  const modalImage = document.getElementById('modalImage');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  
  if (!modal || !modalClose || !modalBackdrop) return; // Safely exit if no modal

  const playBtns = document.querySelectorAll('.work-play-btn');

  playBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const videoSrc = btn.getAttribute('data-video');
      const imgSrc = btn.getAttribute('data-img');
      
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // prevent scrolling
      
      if (videoSrc) {
        modalVideo.src = videoSrc;
        modalVideo.classList.add('active');
        modalImage.classList.remove('active');
        modalVideo.play();
      } else if (imgSrc) {
        modalImage.src = imgSrc;
        modalImage.classList.add('active');
        modalVideo.classList.remove('active');
        modalVideo.pause();
      }
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // restore scrolling
    setTimeout(() => {
      modalVideo.pause();
      modalVideo.src = '';
      modalImage.src = '';
    }, 400); // Wait for transition
  };

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  
  // Escape key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
});
