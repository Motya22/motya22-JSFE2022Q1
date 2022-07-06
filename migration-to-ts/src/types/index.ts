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
