import Products from './products/products';
import { IProduct } from '../../types/index';
import Cart from './cart/cart';

export class AppView {
  products: Products;
  cart: Cart;

  constructor() {
    this.products = new Products();
    this.cart = new Cart();
  }

  renderProducts(data: IProduct[]) {
    this.products.render(data);
  }

  renderCart(value: string) {
    this.cart.render(value);
  }
}

export default AppView;
