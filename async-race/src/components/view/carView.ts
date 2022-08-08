import { ICar } from '../../types';
import getCarIconView from './carIconView';

const getCarView = ({ id, name, color }: ICar) => {
  return `
    <div class="car">
      <div>
        <button data-select-car=${id} class="btn">Select</button>
        <button data-delete-car=${id} class="btn">Remove</button>
        <h3 class="car__name">${name}</h3>
      </div>
      <div class="car__track">
        <div class="car__road">
          <div>
            <button data-start-engine=${id} class="btn">A</button>
            <button data-stop-engine=${id} class="btn">B</button>
          </div>
          <div class="car__icon">
            ${getCarIconView(color)}
          </div>
        </div>
        <div class="car__flag">⚑</div>
      </div>
    </div>
  `;
};

export default getCarView;
