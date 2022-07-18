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

    const productsCards = document.querySelector('.products__cards') as HTMLDivElement;

    productsCards.addEventListener('click', (e) =>
      this.controller.changeCartScore(e, (value) => this.view.renderCart(value))
    );

    const searchInput = document.querySelector('#searchInput') as HTMLInputElement;

    searchInput.addEventListener('input', (e) =>
      this.controller.getProducts((data) => {
        const filteredData = this.controller.filterByName(e, data as IProduct[]);

        this.view.renderProducts(filteredData);
      })
    );
  }
}

export default App;
