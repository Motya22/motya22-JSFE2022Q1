import AppController from '../controller/controller';
import { AppView } from '../view/appView';
import { INewsData, ISourcesData } from '../../types/index';

class App {
    controller: AppController;
    view: AppView;

    constructor() {
        this.controller = new AppController();
        this.view = new AppView();
    }

    start() {
        const sources = document.querySelector('.sources') as HTMLDivElement;

        sources.addEventListener('click', (e) =>
            this.controller.getNews(e, (data) => this.view.drawNews(data as INewsData))
        );
        this.controller.getSources((data) => this.view.drawSources(data as ISourcesData));
    }
}

export default App;
