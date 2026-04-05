const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.classList.remove('bg-transparent');
    navbar.classList.add('bg-white/90', 'shadow-sm');
  } else {
    navbar.classList.add('bg-transparent');
    navbar.classList.remove('bg-white/90', 'shadow-sm');
  }
});
