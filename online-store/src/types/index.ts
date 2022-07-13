export interface IProduct {
  id: string;
  name: string;
  quantity: string;
  releaseYear: string;
  urlToImage: string;
  manufacturer: string;
  color: string;
  camerasNum: string;
  popular: boolean;
}

export type Options = { [key: string]: string };

export type Callback = (data?: IProduct[]) => void;
