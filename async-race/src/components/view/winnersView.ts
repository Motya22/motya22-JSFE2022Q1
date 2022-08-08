import { IStore } from '../../types';
import getWinnerView from './winnerView';

const getWinnersView = ({ winnersCount, winnersPage, winners }: IStore) => {
  return `
    <h1 class="winners__title">Winners (${winnersCount})</h1>
    <h2 class="winners__subtitle">Page #${winnersPage}</h2>
    <table class="winners__table table">
      <thead class="table__head">
        <tr class="table__row">
          <th>Number</th>
          <th>Car</th>
          <th>Name</th>
          <th>Wins</th>
          <th>Time (sec.)</th>
        </tr>
      </thead>
      <tbody class="table__body">
        ${winners.map((winner) => `<tr class="table__row">${getWinnerView(winner)}</tr>`).join('')}
      </tbody>
    </table>
  `;
};

export default getWinnersView;
