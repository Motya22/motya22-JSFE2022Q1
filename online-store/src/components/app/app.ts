class App {
  render() {
    const cards = document.querySelector('#cards') as HTMLDivElement;

    cards.innerHTML = 'Product cards';
    cards.style.backgroundImage = `url(./assets/iphone-11.jpg)`;
  }
}

export default App;
