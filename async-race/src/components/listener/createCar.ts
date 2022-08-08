import RaceApi from '../../raceApi';
import { updateGarageState, initialState as store } from '../../store';

const createCatListener = async (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.id === 'btnCreate') {
    const createNameInput = document.querySelector('#createNameInput') as HTMLInputElement;
    const createColorInput = document.querySelector('#createColorInput') as HTMLInputElement;
    const name = createNameInput.value;
    const color = createColorInput.value;

    if (name) {
      await RaceApi.createCar({ name, color });

      await updateGarageState(store);
    }
  }
};

export default createCatListener;
