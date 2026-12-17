export declare const syncWrite: {
    init(config: {
        baseUrl: string;
        apiKey: string;
    }): void;
    save(key: string, value: any): Promise<any>;
};
export declare const syncGet: {
    get(key: string): Promise<any>;
};
