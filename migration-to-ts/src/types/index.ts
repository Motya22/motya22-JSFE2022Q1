export interface ISource {
    id: string;
    name: string;
}

export interface INews {
    urlToImage: string;
    author: string;
    source: { name: string };
    publishedAt: string;
    title: string;
    description: string;
    url: string;
}

export type Status = 'ok' | 'error';

export interface INewsData {
    status: Status;
    articles: INews[];
}

export interface ISourcesData {
    status: Status;
    sources: ISource[];
}

export type Options = { [key: string]: string };

export type Callback<T> = (data?: T) => void;
