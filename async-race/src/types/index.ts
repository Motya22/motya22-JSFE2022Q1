export enum Path {
  Garage = '/garage',
  Engine = '/engine',
  Winners = '/winners',
}

export interface ICar {
  id?: number;
  name: string;
  color: string;
}

export enum EngineStatus {
  Started = 'started',
  Stopped = 'stopped',
  Drive = 'drive',
}

export interface IWinner {
  id?: number;
  wins: number;
  time: number;
}
