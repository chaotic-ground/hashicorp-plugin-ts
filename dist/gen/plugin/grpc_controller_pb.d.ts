import type { GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv2";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file plugin/grpc_controller.proto.
 */
export declare const file_plugin_grpc_controller: GenFile;
/**
 * @generated from message plugin.Empty
 */
export type Empty = Message<"plugin.Empty"> & {};
/**
 * Describes the message plugin.Empty.
 * Use `create(EmptySchema)` to create a new message.
 */
export declare const EmptySchema: GenMessage<Empty>;
/**
 * The GRPCController is responsible for telling the plugin server to shutdown.
 *
 * @generated from service plugin.GRPCController
 */
export declare const GRPCController: GenService<{
    /**
     * @generated from rpc plugin.GRPCController.Shutdown
     */
    shutdown: {
        methodKind: "unary";
        input: typeof EmptySchema;
        output: typeof EmptySchema;
    };
}>;
//# sourceMappingURL=grpc_controller_pb.d.ts.map