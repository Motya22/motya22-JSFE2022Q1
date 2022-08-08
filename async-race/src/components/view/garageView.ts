import { IStore } from '../../types';
import getCarView from './carView';

const getGarageView = ({ carsCount, carsPage, cars }: IStore) => {
  return `
    <h1 class="garage__title">Garage (${carsCount})</h1>
    <h2 class="garage__subtitle">Page #${carsPage}</h2>
    <ul class="cars__list">
      ${cars.map((car) => `<li class="cars__item">${getCarView(car)}</li>`).join('')}
    </ul>
  `;
};

export default getGarageView;
