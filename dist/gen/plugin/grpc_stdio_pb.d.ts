import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { EmptySchema } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file plugin/grpc_stdio.proto.
 */
export declare const file_plugin_grpc_stdio: GenFile;
/**
 * StdioData is a single chunk of stdout or stderr data that is streamed
 * from GRPCStdio.
 *
 * @generated from message plugin.StdioData
 */
export type StdioData = Message<"plugin.StdioData"> & {
    /**
     * @generated from field: plugin.StdioData.Channel channel = 1;
     */
    channel: StdioData_Channel;
    /**
     * @generated from field: bytes data = 2;
     */
    data: Uint8Array;
};
/**
 * Describes the message plugin.StdioData.
 * Use `create(StdioDataSchema)` to create a new message.
 */
export declare const StdioDataSchema: GenMessage<StdioData>;
/**
 * @generated from enum plugin.StdioData.Channel
 */
export declare enum StdioData_Channel {
    /**
     * @generated from enum value: INVALID = 0;
     */
    INVALID = 0,
    /**
     * @generated from enum value: STDOUT = 1;
     */
    STDOUT = 1,
    /**
     * @generated from enum value: STDERR = 2;
     */
    STDERR = 2
}
/**
 * Describes the enum plugin.StdioData.Channel.
 */
export declare const StdioData_ChannelSchema: GenEnum<StdioData_Channel>;
/**
 * GRPCStdio is a service that is automatically run by the plugin process
 * to stream any stdout/err data so that it can be mirrored on the plugin
 * host side.
 *
 * @generated from service plugin.GRPCStdio
 */
export declare const GRPCStdio: GenService<{
    /**
     * StreamStdio returns a stream that contains all the stdout/stderr.
     * This RPC endpoint must only be called ONCE. Once stdio data is consumed
     * it is not sent again.
     *
     * Callers should connect early to prevent blocking on the plugin process.
     *
     * @generated from rpc plugin.GRPCStdio.StreamStdio
     */
    streamStdio: {
        methodKind: "server_streaming";
        input: typeof EmptySchema;
        output: typeof StdioDataSchema;
    };
}>;
//# sourceMappingURL=grpc_stdio_pb.d.ts.map