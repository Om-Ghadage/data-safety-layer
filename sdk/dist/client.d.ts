export declare class Client {
    baseUrl: string;
    apiKey: string;
    constructor(baseUrl: string, apiKey: string);
    request(path: string, options?: any): Promise<any>;
}
