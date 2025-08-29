const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('main-nav');
const audios = document.querySelectorAll('.audio-player');

hamburger.addEventListener('click', () => {
  const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
  hamburger.setAttribute('aria-expanded', !expanded);
  hamburger.classList.toggle('active');
  mainNav.classList.toggle('active');
});

// Pausar otros audios al reproducir uno
audios.forEach(audio => {
  audio.addEventListener('play', () => {
    audios.forEach(otherAudio => {
      if(otherAudio !== audio) otherAudio.pause();
    });
    // Si menú abierto, cerrar al reproducir audio
    if(mainNav.classList.contains('active')) {
      hamburger.setAttribute('aria-expanded', false);
      hamburger.classList.remove('active');
      mainNav.classList.remove('active');
    }
  });
});

// Cerrar menú hamburguesa al hacer scroll para mejor UX
window.addEventListener('scroll', () => {
  if(mainNav.classList.contains('active')) {
    hamburger.setAttribute('aria-expanded', false);
    hamburger.classList.remove('active');
    mainNav.classList.remove('active');
  }
});
