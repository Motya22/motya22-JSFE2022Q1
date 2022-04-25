// Burger
const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
const menuList = document.querySelector('.menu__list');
const logo = document.querySelector('.logo');

const toggleMenu = () => {
  burger.classList.toggle('open');
  menu.classList.toggle('open');
  logo.classList.toggle('open');
  document.body.classList.toggle('lock');
};
const closeMenu = (e) => {
  // or if current X position < 0 relative to the menu, i.e. click on the dark area
  if (e.target.classList.contains('menu__link') || e.offsetX < 0) {
    burger.classList.remove('open');
    menu.classList.remove('open');
    logo.classList.remove('open');
    document.body.classList.remove('lock');
  }
}

burger.addEventListener('click', toggleMenu);
menu.addEventListener('click', closeMenu);
