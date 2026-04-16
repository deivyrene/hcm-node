import { HttpClient } from '../utils/api-request';
import { HcmConfig } from '../types';
export declare class AuthClient {
    private _httpClient;
    private config;
    private _token;
    constructor(conf: HcmConfig);
    get httpClient(): HttpClient;
    get token(): string;
    refreshToken(): Promise<string>;
}
//# sourceMappingURL=auth.d.ts.map