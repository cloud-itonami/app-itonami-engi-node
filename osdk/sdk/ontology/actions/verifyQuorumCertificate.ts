import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyQuorumCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificateId: {
      displayName: 'CertificateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    connectionId: {
      displayName: 'ConnectionId';
      multiplicity: false;
      nullable: true;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    messageId: {
      displayName: 'MessageId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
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
    verificationReason: {
      displayName: 'VerificationReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    viewHeight: {
      displayName: 'ViewHeight';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    witnessCount: {
      displayName: 'WitnessCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Verifies all witness signatures in a quorum certificate using WebCrypto Ed25519, recording the pass/fail verdict and reason.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificateId: ActionParam.PrimitiveType<'string'>;

    readonly connectionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly messageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly viewHeight: ActionParam.PrimitiveType<'integer'>;

    readonly witnessCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies all witness signatures in a quorum certificate using WebCrypto Ed25519, recording the pass/fail verdict and reason.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyQuorumCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyQuorumCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies all witness signatures in a quorum certificate using WebCrypto Ed25519, recording the pass/fail verdict and reason.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} certificateId
 * @param {ActionParam.PrimitiveType<"string">} [connectionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} [messageId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} viewHeight
 * @param {ActionParam.PrimitiveType<"integer">} witnessCount
 */
export interface verifyQuorumCertificate extends ActionDefinition<verifyQuorumCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyQuorumCertificate';
    description: 'Verifies all witness signatures in a quorum certificate using WebCrypto Ed25519, recording the pass/fail verdict and reason.';
    displayName: 'Verify Quorum Certificate';
    modifiedEntities: {
      QuorumCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyQuorumCertificate.ParamsDefinition;
    rid: 'ri.action.verify-quorum-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-quorum-certificate';

    signatures: verifyQuorumCertificate.Signatures;
  };
  apiName: 'verifyQuorumCertificate';
  type: 'action';
  unsanitizedApiName: 'verify-quorum-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyQuorumCertificate: verifyQuorumCertificate = {
  apiName: 'verifyQuorumCertificate',
  type: 'action',
  unsanitizedApiName: 'verify-quorum-certificate',
  osdkMetadata: $osdkMetadata,
};
