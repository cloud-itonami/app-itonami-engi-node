import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QuorumCertificate } from './QuorumCertificate.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WitnessSignature {
  export type PropertyKeys =
    | 'certificateId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBoundToPayload'
    | 'isValid'
    | 'signatureId'
    | 'updatedAt'
    | 'validationDigest'
    | 'witnessId';

  export interface Links {
    readonly quorumCertificate: $SingleLinkAccessor<QuorumCertificate>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificateId'
     */
    readonly certificateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBoundToPayload'
     */
    readonly isBoundToPayload: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsValid'
     */
    readonly isValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureId'
     */
    readonly signatureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WitnessId'
     */
    readonly witnessId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WitnessSignature, WitnessSignature.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WitnessSignature.Props = keyof WitnessSignature.Props,
  > = $Osdk.Instance<WitnessSignature, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WitnessSignature.Props = keyof WitnessSignature.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WitnessSignature extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WitnessSignature';
  primaryKeyApiName: 'signatureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WitnessSignature.ObjectSet;
    props: WitnessSignature.Props;
    linksType: WitnessSignature.Links;
    strictProps: WitnessSignature.StrictProps;
    requiredProps: 'signatureId';
    apiName: 'WitnessSignature';
    description: 'An individual Ed25519 signature from a witness, bound into the signed payload of a quorum certificate.';
    displayName: 'Witness Signature';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      quorumCertificate: $ObjectMetadata.Link<QuorumCertificate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'signatureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificateId'
       */
      certificateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBoundToPayload'
       */
      isBoundToPayload: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsValid'
       */
      isValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureId'
       */
      signatureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WitnessId'
       */
      witnessId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WitnessSignature';
    status: 'ACTIVE';
    titleProperty: 'signatureId';
    type: 'object';
    visibility: undefined;
  };
}

export const WitnessSignature = {
  type: 'object',
  apiName: 'WitnessSignature',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'signatureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WitnessSignature',
  },
} satisfies WitnessSignature & { internalDoNotUseMetadata: { rid: string } } as WitnessSignature;
