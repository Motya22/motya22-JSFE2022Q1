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

//Get pets data
const fetchPets = async () => {
  const response = await fetch('../../assets/pets.json');
  const petsData = await response.json();

  return petsData;
};

// Modal
const modal = document.querySelector('.modal');
const modalLinks = document.querySelectorAll('.modal-link');
const modalWindow = document.querySelector('.modal__window');

const openModal = () => {
  modal.classList.add('open');
  document.body.classList.add('lock');
};
const closeModal = () => {
  modal.classList.remove('open');
  document.body.classList.remove('lock');
};
const createPetTemplate = (petData) => {
  const fragment = document.createDocumentFragment();
  fragment.innerHTML = `
  <button class="modal__close-button button">
    <svg>
      <use xlink:href="../../assets/icons/sprite.svg#modal-close-button"></use>
    </svg>
  </button>
  <div class="modal__image">
    <img src=${petData.img} alt="Pet${petData.id}">
  </div>
  <div class="modal__content content-modal">
    <div class="content-modal__title">${petData.name}</div>
    <div class="content-modal__subtitle">${petData.type} - ${petData.breed}</div>
    <p class="content-modal__text">
      ${petData.description}
    </p>
    <ul class="content-modal__list">
      <li><span>Age: </span>${petData.age}</li>
      <li><span>Inoculations: </span>${petData.inoculations.join(', ')}</li>
      <li><span>Diseases: </span>${petData.diseases.join(', ')}</li>
      <li><span>Parasites: </span>${petData.parasites.join(', ')}</li>
    </ul>
  </div>`;
  
  return fragment;
};

if (modalLinks.length > 0) {
  modalLinks.forEach((modalLink) => {
    modalLink.addEventListener('click', (e) => {
      if (e.target.closest('.card-our-friends')) {
        const currentCard = e.target.closest('.card-our-friends');

        fetchPets().then((petsData) => {
          const currentPetData = petsData.find((petData) => petData.id === currentCard.id);
          const petTemplate = createPetTemplate(currentPetData);

          modalWindow.innerHTML = '';

          modalWindow.innerHTML = petTemplate.innerHTML;
        });

        openModal();
      }
    });
  })
}

modal.addEventListener('click', (e) => {
  if(!e.target.closest('.modal__window') || e.target.closest('.modal__close-button')) {
    closeModal();
  }
});
