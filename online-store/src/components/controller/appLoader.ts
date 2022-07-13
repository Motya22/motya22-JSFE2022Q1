import Loader from './loader';

class AppLoader extends Loader {
  constructor() {
    super('./assets/products.json');
  }
}

export default AppLoader;
