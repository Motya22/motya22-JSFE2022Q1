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
  if (e.target.classList.contains('menu__link')) {
    burger.classList.remove('open');
    menu.classList.remove('open');
    logo.classList.remove('open');
    document.body.classList.remove('lock');
  }
}

burger.addEventListener('click', toggleMenu);
menuList.addEventListener('click', closeMenu);
