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

//Get pets data
const fetchPets = async () => {
  const response = await fetch('../../assets/pets.json');
  const petsData = await response.json();

  return petsData;
};
// fetchPets().then((petsData) => console.log(petsData));
// Slider
const leftButton = document.querySelector('.slider-our-friends__button_left');
const rightButton = document.querySelector('.slider-our-friends__button_right');
const slider = document.querySelector('.slider-our-friends__slides');
const leftCards = document.querySelector('.slider-our-friends__slide_left');
const activeCards = document.querySelector('.slider-our-friends__slide_active');
const rightCards = document.querySelector('.slider-our-friends__slide_right');

const leftMove = () => {
  slider.classList.add('transition-left');
  leftButton.classList.add('disabled');
  rightButton.classList.add('disabled');
};
const rightMove = () => {
  slider.classList.add('transition-right');
  rightButton.classList.add('disabled');
  leftButton.classList.add('disabled');
};
const createCardTemplate = ({ id, img, name }) => {
  const card = document.createElement('article');
  card.classList.add('slider-our-friends__card', 'card-slider-our-friends', 'modal-link');
  card.setAttribute('id', id);
  card.innerHTML = `
  <div class="card-slider-our-friends__image">
    <img src=${img} alt="Pet${id}">
  </div>
  <div class="card-slider-our-friends__content">
    <div class="card-slider-our-friends__title">${name}</div>
    <button class="card-slider-our-friends__button button">Learn more</button>
  </div>`;

  return card;
};

leftButton.addEventListener('click', leftMove);
rightButton.addEventListener('click', rightMove);
slider.addEventListener('animationend', (animationEvent) => {
  let changeableCards;

  if (animationEvent.animationName === 'left-move') {
    slider.classList.remove('transition-left');
    activeCards.innerHTML = leftCards.innerHTML;
    changeableCards = leftCards;
  } else {
    slider.classList.remove('transition-right');
    activeCards.innerHTML = rightCards.innerHTML;
    changeableCards = rightCards;
  }

  const activeCardsIds = [...activeCards.querySelectorAll('article[id]')].map((card) => card.id);

  fetchPets().then((petsData) => {
    const petsWithoutActiveIds = petsData.filter((petData) => activeCardsIds.every((id) => id !== petData.id));
    
    changeableCards.innerHTML = '';

    for (let i = 0; i < 3; i++) {
      const card = createCardTemplate(petsWithoutActiveIds[i]);
      changeableCards.append(card);
    }
  });
  
  leftButton.classList.remove('disabled');
  rightButton.classList.remove('disabled');
})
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
      if (e.target.closest('.card-slider-our-friends')) {
        const currentCard = e.target.closest('.card-slider-our-friends');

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
