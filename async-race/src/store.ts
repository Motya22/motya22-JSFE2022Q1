import render from './components/view';
import RaceApi from './raceApi';
import { IStore } from './types';

export const initialState: IStore = {
  carsPage: 1,
  cars: [],
  carsCount: 1,
  winnersPage: 1,
  winners: [],
  winnersCount: 1,
  view: 'garage',
};

const getCars = async () => {
  const { cars, count: carsCount } = await RaceApi.getCars(1);

  initialState.cars = cars;
  initialState.carsCount = carsCount;
};

const getWinners = async () => {
  const { winners, count: winnersCount } = await RaceApi.getWinners({ page: 1 });

  initialState.winners = winners;
  initialState.winnersCount = winnersCount;
};

export const updateGarageState = async (currentState: IStore) => {
  const { cars, count } = await RaceApi.getCars(currentState.carsPage);

  currentState.cars = cars;
  currentState.carsCount = count;

  render();
};

getCars();
getWinners();
