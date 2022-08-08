import { getElement } from '../../utils';
import getNavView from './navView';
import { initialState as store } from '../../store';
import getGarageView from './garageView';
import getWinnersView from './winnersView';
import getControlPanelView from './controlPanelView';
import getPaginationView from './paginationView';

const render = () => {
  const html = `
    <header class="header">
      ${getNavView()}
    </header>
    <main class="main">
      ${store.view === 'garage' ? getControlPanelView() : ''}
      ${store.view === 'garage' ? getGarageView(store) : getWinnersView(store)}
      ${store.view === 'garage' ? getPaginationView(store) : ''}
    </main>
  `;

  const root = getElement('#root') as HTMLDivElement;

  root.innerHTML = html;
};

export default render;
