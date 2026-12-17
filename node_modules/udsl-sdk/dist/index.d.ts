export declare const UDSL: {
    init(cfg: {
        baseUrl: string;
        apiKey: string;
    }): void;
    save(key: string, value: any): Promise<any>;
    get(key: string): Promise<any>;
};
