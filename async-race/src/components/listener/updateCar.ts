import RaceApi from '../../raceApi';
import { updateGarageState, initialState as store } from '../../store';
import { selectedCar } from './selectCar';

const updateCarListener = async (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.id === 'btnUpdate') {
    const updateNameInput = document.querySelector('#updateNameInput') as HTMLInputElement;
    const updateColorInput = document.querySelector('#updateColorInput') as HTMLInputElement;
    const name = updateNameInput.value;
    const color = updateColorInput.value;

    if (selectedCar && name) {
      await RaceApi.updateCar(selectedCar, { name, color });
      await updateGarageState(store);
    }
  }
};

export default updateCarListener;
