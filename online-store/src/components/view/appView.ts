import Products from './products/products';
import { IProduct } from '../../types/index';

export class AppView {
  products: Products;

  constructor() {
    this.products = new Products();
  }

  renderProducts(data: IProduct[]) {
    this.products.render(data);
  }
}

export default AppView;
