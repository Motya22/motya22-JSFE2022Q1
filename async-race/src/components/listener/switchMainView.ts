import { initialState as store } from '../../store';
import render from '../view';

const switchMainViewListener = (e: MouseEvent) => {
  const target = e.target as HTMLElement;

  if (target.dataset.switchTo) {
    const view = target.dataset.switchTo as 'garage' | 'winners';
    store.view = view;

    render();
  }
};

export default switchMainViewListener;
