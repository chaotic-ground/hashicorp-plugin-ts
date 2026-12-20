/**
 * GRPCStdio is a service that is automatically run by the plugin process
 * to stream any stdout/err data so that it can be mirrored on the plugin
 * host side.
 *
 * @generated from service plugin.GRPCStdio
 */
export declare const GRPCStdio: {
    readonly typeName: "plugin.GRPCStdio";
    readonly methods: {
        /**
         * StreamStdio returns a stream that contains all the stdout/stderr.
         * This RPC endpoint must only be called ONCE. Once stdio data is consumed
         * it is not sent again.
         *
         * Callers should connect early to prevent blocking on the plugin process.
         *
         * @generated from rpc plugin.GRPCStdio.StreamStdio
         */
        readonly streamStdio: {
            readonly name: "StreamStdio";
            readonly I: any;
            readonly O: any;
            readonly kind: any;
        };
    };
};
//# sourceMappingURL=grpc_stdio_connect.d.ts.map