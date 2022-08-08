import render from './components/view';
import './index.scss';
import { updateGarageState, initialState as store } from './store';
import listener from './components/listener';

render();

updateGarageState(store);

listener();
