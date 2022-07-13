import AppController from '../controller/appController';
import { AppView } from '../view/appView';
import { IProduct } from '../../types/index';

class App {
  controller: AppController;
  view: AppView;

  constructor() {
    this.controller = new AppController();
    this.view = new AppView();
  }

  render() {
    this.controller.getProducts((data) => this.view.renderProducts(data as IProduct[]));
  }
}

export default App;
