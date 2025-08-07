/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Menu show */
navToggle.addEventListener('click', () =>{
   navMenu.classList.add('show-menu')
})

/* Menu hidden */
navClose.addEventListener('click', () =>{
   navMenu.classList.remove('show-menu')
})

/*=============== SEARCH ===============*/
const search = document.getElementById('search'),
      searchBtn = document.getElementById('search-btn'),
      searchClose = document.getElementById('search-close')

/* Search show */
searchBtn.addEventListener('click', () =>{
   search.classList.add('show-search')
})

/* Search hidden */
searchClose.addEventListener('click', () =>{
   search.classList.remove('show-search')
})

/*=============== LOGIN ===============*/
const login = document.getElementById('login'),
      loginBtn = document.getElementById('login-btn'),
      loginClose = document.getElementById('login-close')

/* Login show */
loginBtn.addEventListener('click', () =>{
   login.classList.add('show-login')
})

/* Login hidden */
loginClose.addEventListener('click', () =>{
   login.classList.remove('show-login')
})



 const slides = document.getElementById('slides');
  const navButtons = document.querySelectorAll('.nav-btn');
  const slideCount = navButtons.length;
  let currentIndex = 0;

  function goToSlide(index) {
    index = Math.max(0, Math.min(index, slideCount - 1));
    slides.style.transform = `translateX(-${index * 100}%)`;
    currentIndex = index;
    navButtons.forEach(btn => btn.classList.remove('active'));
    navButtons[index].classList.add('active');
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.getAttribute('data-index'));
      goToSlide(index);
    });
  });

  // لمس/کشیدن
  let startX = 0;
  let isDragging = false;

  slides.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    isDragging = true;
  });

  slides.addEventListener('touchmove', e => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = startX - currentX;
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentIndex < slideCount - 1) {
        goToSlide(currentIndex + 1);
      } else if (diff < 0 && currentIndex > 0) {
        goToSlide(currentIndex - 1);
      }
      isDragging = false;
    }
  });

  slides.addEventListener('touchend', () => {
    isDragging = false;
  });

  // راه‌اندازی اولیه
  goToSlide(0);