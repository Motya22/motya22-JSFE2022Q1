import changePageListener from './changePage';
import createCatListener from './createCar';
import deleteCarListener from './deleteCar';
import { selectCarListener } from './selectCar';
import switchMainViewListener from './switchMainView';
import updateCarListener from './updateCar';

const listener = () => {
  document.body.addEventListener('click', (e) => {
    switchMainViewListener(e);
    createCatListener(e);
    deleteCarListener(e);
    selectCarListener(e);
    updateCarListener(e);
    changePageListener(e);
  });
};

export default listener;
