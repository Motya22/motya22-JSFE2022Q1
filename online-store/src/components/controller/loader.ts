import { Options, Callback } from '../../types/index';

class Loader {
  baseLink: string;
  options?: Options;

  constructor(baseLink: string, options?: Options) {
    this.baseLink = baseLink;
    this.options = options;
  }

  getResp(
    { options }: { options?: Options },
    callback = () => {
      console.error('No callback for GET response');
    }
  ) {
    this.load('GET', callback, options);
  }

  errorHandler(res: Response) {
    if (!res.ok) {
      if (res.status === 401 || res.status === 404)
        console.log(`Sorry, but there is ${res.status} error: ${res.statusText}`);
      throw Error(res.statusText);
    }

    return res;
  }

  makeUrl(options?: Options) {
    const urlOptions = { ...this.options, ...options };
    let url = `${this.baseLink}?`;

    Object.keys(urlOptions).forEach((key) => {
      url += `${key}=${urlOptions[key]}&`;
    });

    return url.slice(0, -1);
  }

  load(method: string, callback: Callback, options?: Options) {
    fetch(this.makeUrl(options), { method })
      .then(this.errorHandler)
      .then((res) => res.json())
      .then((data) => callback(data))
      .catch((err) => console.error(err));
  }
}

export default Loader;
