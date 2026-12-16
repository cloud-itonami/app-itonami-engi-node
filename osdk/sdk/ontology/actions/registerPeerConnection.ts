import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPeerConnection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    hubId: {
      displayName: 'HubId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isEgressPermitted: {
      displayName: 'IsEgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSeenViewHeight: {
      displayName: 'LastSeenViewHeight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    peerPublicKey: {
      displayName: 'PeerPublicKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Registers a new inbound peer connection when a WebSocket upgrade is accepted on the /peer endpoint, recording the peer's public key and connection timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly connectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly connectionId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hubId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isEgressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSeenViewHeight?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly peerPublicKey: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new inbound peer connection when a WebSocket upgrade is accepted on the /peer endpoint, recording the peer's public key and connection timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPeerConnection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPeerConnection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new inbound peer connection when a WebSocket upgrade is accepted on the /peer endpoint, recording the peer's public key and connection timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} connectedAt
 * @param {ActionParam.PrimitiveType<"string">} connectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hubId]
 * @param {ActionParam.PrimitiveType<"boolean">} isEgressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [lastSeenViewHeight]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} peerPublicKey
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPeerConnection extends ActionDefinition<registerPeerConnection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPeerConnection';
    description: "Registers a new inbound peer connection when a WebSocket upgrade is accepted on the /peer endpoint, recording the peer's public key and connection timestamp.";
    displayName: 'Register Peer Connection';
    modifiedEntities: {
      PeerConnection: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPeerConnection.ParamsDefinition;
    rid: 'ri.action.register-peer-connection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-peer-connection';

    signatures: registerPeerConnection.Signatures;
  };
  apiName: 'registerPeerConnection';
  type: 'action';
  unsanitizedApiName: 'register-peer-connection';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPeerConnection: registerPeerConnection = {
  apiName: 'registerPeerConnection',
  type: 'action',
  unsanitizedApiName: 'register-peer-connection',
  osdkMetadata: $osdkMetadata,
};
