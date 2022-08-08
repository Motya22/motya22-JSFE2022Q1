import { EngineStatus, ICar, IWinner, Path } from './types';

class RaceApi {
  baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async getCars(page: number, limit = 7) {
    const fullUrl = `${this.baseUrl}${Path.Garage}?_page=${page}&_limit=${limit}`;
    const response = await fetch(fullUrl);
    const cars = await response.json();
    const count = Number(response.headers.get('X-Total-Count'));

    return {
      cars,
      count,
    };
  }

  async getCar(id: number) {
    const fullUrl = `${this.baseUrl}${Path.Garage}/${id}`;
    const response = await fetch(fullUrl);
    const car = await response.json();

    return car;
  }

  async createCar(body: ICar) {
    const fullUrl = `${this.baseUrl}${Path.Garage}`;
    const response = await fetch(fullUrl, {
      method: 'POST',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();

    return data;
  }

  async deleteCar(id: number) {
    const fullUrl = `${this.baseUrl}${Path.Garage}/${id}`;
    const response = await fetch(fullUrl, { method: 'DELETE' });
    const data = await response.json();

    return data;
  }

  async updateCar(id: number, body: ICar) {
    const fullUrl = `${this.baseUrl}${Path.Garage}/${id}`;
    const response = await fetch(fullUrl, {
      method: 'PUT',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();

    return data;
  }

  async startEngine(id: number) {
    const fullUrl = `${this.baseUrl}${Path.Engine}?id=${id}&status=${EngineStatus.Started}`;
    const response = await fetch(fullUrl, {
      method: 'PATCH',
    });
    const data = await response.json();

    return data;
  }

  async stopEngine(id: number) {
    const fullUrl = `${this.baseUrl}${Path.Engine}?id=${id}&status=${EngineStatus.Stopped}`;
    const response = await fetch(fullUrl, {
      method: 'PATCH',
    });
    const data = await response.json();

    return data;
  }

  async drive(id: number) {
    try {
      const fullUrl = `${this.baseUrl}${Path.Engine}?id=${id}&status=${EngineStatus.Drive}`;
      const response = await fetch(fullUrl, {
        method: 'PATCH',
      });
      const data = await response.json();

      return data;
    } catch (error) {
      if (error) {
        return { success: false };
      }
    }
  }

  async getWinners({ page, limit = 10, sortBy = '', order = '' }: { [key: string]: string | number }) {
    const fullUrl = `${this.baseUrl}${Path.Winners}?_page=${page}&_limit=${limit}&_sort=${sortBy}&_order=${order}`;
    const response = await fetch(fullUrl);
    const winners = await response.json();
    const count = Number(response.headers.get('X-Total-Count'));

    return {
      winners: await Promise.all(
        winners.map(async (winner: IWinner) => ({ ...winner, car: await this.getCar(winner.id as number) }))
      ),
      count,
    };
  }

  async getWinner(id: number) {
    const fullUrl = `${this.baseUrl}${Path.Winners}/${id}`;
    const response = await fetch(fullUrl);
    const winner = await response.json();

    return winner;
  }

  async createWinner(body: IWinner) {
    const fullUrl = `${this.baseUrl}${Path.Winners}`;
    const response = await fetch(fullUrl, {
      method: 'POST',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();

    return data;
  }

  async deleteWinner(id: number) {
    const fullUrl = `${this.baseUrl}${Path.Winners}/${id}`;
    const response = await fetch(fullUrl, { method: 'DELETE' });
    const data = await response.json();

    return data;
  }

  async updateWinner(id: number, body: IWinner) {
    const fullUrl = `${this.baseUrl}${Path.Winners}/${id}`;
    const response = await fetch(fullUrl, {
      method: 'PUT',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();

    return data;
  }

  async saveWinner({ id, time }: IWinner) {
    const winner = await this.getWinner(id as number);

    if (winner.status === 404) {
      await this.createWinner({
        id,
        wins: 1,
        time,
      });
    } else {
      await this.updateWinner(id as number, {
        wins: winner.wins + 1,
        time: winner.time > time ? time : winner.time,
      });
    }
  }
}

export default new RaceApi('http://localhost:3000');
