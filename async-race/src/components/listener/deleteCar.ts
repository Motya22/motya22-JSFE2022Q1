import RaceApi from '../../raceApi';
import { updateGarageState, initialState as store } from '../../store';

const deleteCarListener = async (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.dataset.deleteCar) {
    const id = Number(target.dataset.deleteCar);

    await RaceApi.deleteCar(id);

    await updateGarageState(store);
  }
};

export default deleteCarListener;
