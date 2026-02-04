export interface ICat {
    slug: string,
    name: string,
    url: string
};

export interface IData {
    id: number,
    title: string,
    description: string,
    category: string,
    price: number,
    thumbnail: string,
    images: string[]
};

export interface IProd extends IData {
    total: number,
    skip: number,
    limit: number,
    products: IData[]
};




