import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace detachPeerConnection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    connectedAt: {
      displayName: 'ConnectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    connectionId: {
      displayName: 'ConnectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    messageId: {
      displayName: 'MessageId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    peerId: {
      displayName: 'PeerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a peer connection as inactive when the WebSocket closes or the peer disconnects.
   */
  export interface Params {
    readonly connectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly connectionId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSeenAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly messageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly peerId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a peer connection as inactive when the WebSocket closes or the peer disconnects.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: detachPeerConnection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<detachPeerConnection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a peer connection as inactive when the WebSocket closes or the peer disconnects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} connectedAt
 * @param {ActionParam.PrimitiveType<"string">} connectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSeenAt
 * @param {ActionParam.PrimitiveType<"string">} [messageId]
 * @param {ActionParam.PrimitiveType<"string">} peerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface detachPeerConnection extends ActionDefinition<detachPeerConnection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'detachPeerConnection';
    description: 'Mark a peer connection as inactive when the WebSocket closes or the peer disconnects.';
    displayName: 'Detach Peer Connection';
    modifiedEntities: {
      PeerConnection: {
        created: true;
        modified: false;
      };
    };
    parameters: detachPeerConnection.ParamsDefinition;
    rid: 'ri.action.detach-peer-connection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'detach-peer-connection';

    signatures: detachPeerConnection.Signatures;
  };
  apiName: 'detachPeerConnection';
  type: 'action';
  unsanitizedApiName: 'detach-peer-connection';
  osdkMetadata: typeof $osdkMetadata;
}

export const detachPeerConnection: detachPeerConnection = {
  apiName: 'detachPeerConnection',
  type: 'action',
  unsanitizedApiName: 'detach-peer-connection',
  osdkMetadata: $osdkMetadata,
};
