export type HelloResponse<T> = {
    message: string;
    timestamp: string;
    data: T;
}

export type User = {
    id: string;
    name: string;
    email: string;
    createdAt: string;
}