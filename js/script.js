const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.hamburger');
const mainNav = document.querySelector('.main-nav');
const menuLinks = document.querySelectorAll('.main-menu a');

function toggleTheme() {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeButton.setAttribute('aria-pressed', 'true');
  } else {
    themeButton.setAttribute('aria-pressed', 'false');
  }
}

function closeMenu() {
  mainNav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '메뉴 열기');
  menuButton.textContent = '☰';
}

function toggleMenu() {
  mainNav.classList.toggle('open');

  if (mainNav.classList.contains('open')) {
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', '메뉴 닫기');
    menuButton.textContent = '×';
  } else {
    closeMenu();
  }
}

themeButton.addEventListener('click', toggleTheme);
menuButton.addEventListener('click', toggleMenu);

menuLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

const collectionSlider = document.querySelector('.collection .swiper');

if (collectionSlider && typeof Swiper !== 'undefined') {
  const swiper = new Swiper(collectionSlider, {
    rewind: true,
    speed: 500,
    slidesPerView: 1,
    spaceBetween: 16,
    pagination: {
      el: '.collection-pagination',
      clickable: true
    },
    navigation: {
      prevEl: '.collection-prev',
      nextEl: '.collection-next'
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true
    },
    a11y: {
      prevSlideMessage: '이전 향수',
      nextSlideMessage: '다음 향수',
      paginationBulletMessage: '{{index}}번 향수 보기',
      slideLabelMessage: '전체 {{slidesLength}}개 중 {{index}}번째 향수'
    }
  });
  document.querySelector('.collection').classList.add('slider-ready');
}

if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 700,
    offset: 80,
    once: true
  });
}

const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  const fields = contactForm.querySelectorAll('[required]');
  const submitButton = document.querySelector('#contact-submit');
  const successModal = document.querySelector('#success-modal');
  const modalCloseButton = document.querySelector('.modal-close');

  function openSuccessModal() {
    successModal.classList.add('open');
    document.body.classList.add('modal-open');
    modalCloseButton.focus();
  }

  function closeSuccessModal() {
    successModal.classList.remove('open');
    document.body.classList.remove('modal-open');
    submitButton.focus();
  }

  submitButton.addEventListener('click', function () {
    let isValid = true;

    fields.forEach(function (field) {
      const value = field.value.trim();
      const errorMessage = document.querySelector('#' + field.id + '-error');
      let message = '';

      if (value === '') {
        if (field.id === 'name') {
          message = '이름을 입력해 주세요.';
        } else if (field.id === 'email') {
          message = '이메일을 입력해 주세요.';
        } else if (field.id === 'inquiry-type') {
          message = '문의 유형을 선택해 주세요.';
        } else if (field.id === 'message') {
          message = '문의 내용을 입력해 주세요.';
        }
      } else if (field.id === 'email') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailPattern.test(value) === false) {
          message = '올바른 이메일 형식으로 입력해 주세요.';
        }
      }

      errorMessage.textContent = message;
      if (message !== '') {
        field.classList.add('error');
        field.setAttribute('aria-invalid', 'true');
        errorMessage.classList.add('open');
        if (isValid) {
          field.focus();
        }
        isValid = false;
      } else {
        field.classList.remove('error');
        field.setAttribute('aria-invalid', 'false');
        errorMessage.classList.remove('open');
      }
    });

    if (isValid) {
      openSuccessModal();
    }
  });

  modalCloseButton.addEventListener('click', closeSuccessModal);

  document.addEventListener('keydown', function (event) {
    if (successModal.classList.contains('open')) {
      if (event.key === 'Escape') {
        closeSuccessModal();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        modalCloseButton.focus();
      }
    }
  });

}
