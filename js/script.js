const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.hamburger');
const mainNav = document.querySelector('.main-nav');
const menuLinks = document.querySelectorAll('.main-menu a');

// JS는 클래스를 바꾸고, 실제 색상과 배치는 CSS에서 처리합니다.
function toggleTheme() {
  document.body.classList.toggle('dark-mode');

  // 보조 기술에도 버튼의 현재 켜짐 상태를 전달합니다.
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

// 12주차의 Swiper 초기화에 화살표를 연결하고 모든 화면에서 한 장씩 표시합니다.
const collectionSlider = document.querySelector('.collection .swiper');

if (collectionSlider && typeof Swiper !== 'undefined') {
  const swiper = new Swiper(collectionSlider, {
    // 제품 4개를 복제하지 않고 양 끝에서 처음·마지막으로 돌아갑니다.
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

// AOS를 불러오지 못해도 콘텐츠를 숨기지 않으며, 문의 페이지에는 연결하지 않습니다.
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 700,
    offset: 80,
    once: true,
    disable: function () {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  });
}

// 문의 페이지에만 폼이 있으므로 요소가 있을 때 검증을 연결합니다.
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  const fields = contactForm.querySelectorAll('[required]');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const successModal = document.querySelector('#success-modal');
  const modalCloseButton = document.querySelector('.modal-close');

  function validateField(field) {
    // 공백만 입력한 값도 빈 값으로 검사합니다.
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
      // 12주차에서 검색·AI 보완을 허용한 이메일 형식 검사입니다.
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        message = '올바른 이메일 형식으로 입력해 주세요.';
      }
    }

    errorMessage.textContent = message;
    if (message !== '') {
      field.classList.add('error');
      field.setAttribute('aria-invalid', 'true');
      errorMessage.hidden = false;
      return false;
    }

    field.classList.remove('error');
    field.setAttribute('aria-invalid', 'false');
    errorMessage.hidden = true;
    return true;
  }

  function openSuccessModal() {
    successModal.hidden = false;
    document.body.classList.add('modal-open');
    modalCloseButton.focus();
  }

  function closeSuccessModal() {
    successModal.hidden = true;
    document.body.classList.remove('modal-open');
    submitButton.focus();
  }

  contactForm.addEventListener('submit', function (event) {
    // 기본 제출을 먼저 막아 서버로 입력값을 전송하지 않습니다.
    event.preventDefault();
    let isValid = true;
    let firstInvalidField = null;

    fields.forEach(function (field) {
      if (!validateField(field)) {
        isValid = false;
        if (firstInvalidField === null) {
          firstInvalidField = field;
        }
      }
    });

    if (isValid) {
      openSuccessModal();
    } else {
      firstInvalidField.focus();
    }
  });

  fields.forEach(function (field) {
    field.addEventListener('input', function () {
      if (field.classList.contains('error')) {
        validateField(field);
      }
    });
  });

  modalCloseButton.addEventListener('click', closeSuccessModal);
  successModal.addEventListener('click', function (event) {
    if (event.target === successModal) {
      closeSuccessModal();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (!successModal.hidden) {
      if (event.key === 'Escape') {
        closeSuccessModal();
      } else if (event.key === 'Tab') {
        // 모달의 유일한 조작 요소인 닫기 버튼에 키보드 포커스를 유지합니다.
        event.preventDefault();
        modalCloseButton.focus();
      }
    }
  });

  submitButton.disabled = false;
}
