"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthClient = void 0;
const api_request_1 = require("../utils/api-request");
const REFRESH_TOKEN_METHOD = 'POST';
const ENDPOINT = 'https://logintestlf.hwcloudtest.cn/oauth2/token';
class AuthClient {
    constructor(conf) {
        this._httpClient = new api_request_1.HttpClient();
        this.config = conf;
    }
    get httpClient() {
        return this._httpClient;
    }
    get token() {
        return this._token;
    }
    async refreshToken() {
        let option = {};
        option.uri = this.config.authUrl ? this.config.authUrl : ENDPOINT;
        option.headers = {
            'Content-Type': 'application/x-www-form-urlencoded',
        };
        option.form = {
            grant_type: 'client_credentials',
            client_secret: this.config.appSecret,
            client_id: this.config.appId,
        };
        option.method = REFRESH_TOKEN_METHOD;
        option.json = true;
        return this._httpClient.sendWithRetry(option).then((res) => {
            this._token = res.data.access_token;
            return this._token;
        });
    }
}
exports.AuthClient = AuthClient;
//# sourceMappingURL=auth.js.map