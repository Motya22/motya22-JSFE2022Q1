import { IWinnerWithCar } from './../../types/index';
import getCarIconView from './carIconView';

const getWinnerView = (winner: IWinnerWithCar) => {
  return `
    <td>${winner.id}</td>
    <td>${getCarIconView(winner.car.color)}</td>
    <td>${winner.car.name}</td>
    <td>${winner.wins}</td>
    <td>${winner.time}</td>
  `;
};

export default getWinnerView;
