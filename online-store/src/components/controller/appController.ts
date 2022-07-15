import AppLoader from './appLoader';
import { Callback } from '../../types/index';
import CartChanger from './cartChanger';

class AppController extends AppLoader {
  cartChanger: CartChanger;

  constructor() {
    super();
    this.cartChanger = new CartChanger();
  }

  getProducts(callback: Callback) {
    super.getResp({}, callback);
  }

  changeCartScore(e: Event, callback: (value: string) => void) {
    const target = e.target as HTMLElement;

    if (target.closest('.card')) {
      const card = target.closest('.card') as HTMLDivElement;
      const method = card.classList.contains('active') ? 'decrease' : 'increase';

      this.cartChanger.changeScore(method, callback);
      card.classList.toggle('active');
    }
  }
}

export default AppController;
