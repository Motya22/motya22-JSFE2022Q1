class CartChanger {
  score: number;

  constructor() {
    this.score = 0;
  }

  changeScore(method: 'increase' | 'decrease', callback: (value: string) => void) {
    const value = `${method === 'increase' ? ++this.score : --this.score}`;

    callback(value);
  }
}

export default CartChanger;
