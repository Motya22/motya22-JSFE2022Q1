import AppLoader from './appLoader';
import { Callback } from '../../types/index';

class AppController extends AppLoader {
  getProducts(callback: Callback) {
    super.getResp({}, callback);
  }
}

export default AppController;
