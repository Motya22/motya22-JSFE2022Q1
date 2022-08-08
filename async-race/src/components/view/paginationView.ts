import { IStore } from '../../types';

const getPaginationView = (store: IStore) => {
  const MAX_CARS_PER_PAGE = 7;
  const lastPage = Math.ceil(store.carsCount / MAX_CARS_PER_PAGE);

  return `
    <div>
      <button class="btn" id="btnPrev" ${store.carsPage === 1 ? 'disabled' : ''}>Previos</button>
      <button class="btn" id="btnNext" ${store.carsPage === lastPage ? 'disabled' : ''}>Next</button>
    </div>
  `;
};

export default getPaginationView;
