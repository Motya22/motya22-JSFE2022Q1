import { initialState as store, updateGarageState } from '../../store';

const changePageListener = async (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.id === 'btnPrev') {
    store.carsPage = store.carsPage - 1;
    await updateGarageState(store);
  } else if (target.id === 'btnNext') {
    store.carsPage = store.carsPage + 1;
    await updateGarageState(store);
  }
};

export default changePageListener;
