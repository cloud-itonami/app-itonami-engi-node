import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HubState } from './HubState.js';
import type { NewViewMessage } from './NewViewMessage.js';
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

export namespace PeerConnection {
  export type PropertyKeys =
    | 'connectedAt'
    | 'connectionId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSeenAt'
    | 'messageId'
    | 'peerId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly peerConnection: $SingleLinkAccessor<NewViewMessage>;
    readonly peerConnections: HubState.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConnectedAt'
     */
    readonly connectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConnectionId'
     */
    readonly connectionId: $PropType['string'];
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSeenAt'
     */
    readonly lastSeenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MessageId'
     */
    readonly messageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeerId'
     */
    readonly peerId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PeerConnection, PeerConnection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PeerConnection.Props = keyof PeerConnection.Props,
  > = $Osdk.Instance<PeerConnection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PeerConnection.Props = keyof PeerConnection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PeerConnection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PeerConnection';
  primaryKeyApiName: 'connectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PeerConnection.ObjectSet;
    props: PeerConnection.Props;
    linksType: PeerConnection.Links;
    strictProps: PeerConnection.StrictProps;
    requiredProps: 'connectionId';
    apiName: 'PeerConnection';
    description: 'A WebSocket peer connection held by the engi-node Worker, representing one remote engi peer attached to the hub.';
    displayName: 'Peer Connection';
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
      peerConnection: $ObjectMetadata.Link<NewViewMessage, false>;
      peerConnections: $ObjectMetadata.Link<HubState, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'connectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConnectedAt'
       */
      connectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConnectionId'
       */
      connectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSeenAt'
       */
      lastSeenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MessageId'
       */
      messageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeerId'
       */
      peerId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.PeerConnection';
    status: 'ACTIVE';
    titleProperty: 'connectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const PeerConnection = {
  type: 'object',
  apiName: 'PeerConnection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'connectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PeerConnection',
  },
} satisfies PeerConnection & { internalDoNotUseMetadata: { rid: string } } as PeerConnection;
