import type { ConnectRouter, Interceptor } from "@connectrpc/connect";
export type HashicorpPlugin = {
    magicCookie: null | {
        name: string;
        value: string;
    };
    mtls: boolean;
    apiProtocolVersion: number;
    pluginProtocolVersion?: 1;
    setupRouter: (router: ConnectRouter) => void;
    interceptors?: Interceptor[];
};
export declare const servePlugin: (plugin: HashicorpPlugin) => void;
//# sourceMappingURL=servePlugin.d.ts.map