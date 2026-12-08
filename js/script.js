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
