class Cart {
  cart: HTMLDivElement;

  constructor() {
    this.cart = document.querySelector('#cart') as HTMLDivElement;
  }

  render(value: string) {
    const cartScore = this.cart.querySelector('span') as HTMLSpanElement;

    cartScore.textContent = value;
  }
}

export default Cart;
