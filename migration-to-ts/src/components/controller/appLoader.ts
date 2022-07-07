import Loader from './loader';

class AppLoader extends Loader {
    constructor() {
        super('https://nodenews.herokuapp.com/', {
            apiKey: '8c6a105045894a5bb3457bfa91afa22c', // получите свой ключ https://newsapi.org/
        });
    }
}

export default AppLoader;
