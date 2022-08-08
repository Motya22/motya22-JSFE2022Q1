import RaceApi from '../../raceApi';

export let selectedCar: null | number = null;

export const selectCarListener = async (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.dataset.selectCar) {
    const id = Number(target.dataset.selectCar);
    const { name, color } = await RaceApi.getCar(id);
    const updateNameInput = document.querySelector('#updateNameInput') as HTMLInputElement;
    const updateColorInput = document.querySelector('#updateColorInput') as HTMLInputElement;

    updateNameInput.value = name;
    updateNameInput.focus();
    updateColorInput.value = color;
    selectedCar = id;
  }
};
