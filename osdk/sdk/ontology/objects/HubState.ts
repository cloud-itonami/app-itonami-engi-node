import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PeerConnection } from './PeerConnection.js';
import type { WorkerDeployment } from './WorkerDeployment.js';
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

export namespace HubState {
  export type PropertyKeys =
    | 'activePeerCount'
    | 'connectionId'
    | 'createdAt'
    | 'deploymentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hubId'
    | 'lastUpdatedAt'
    | 'lastViewNumber'
    | 'observabilityEnabled'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hubState: $SingleLinkAccessor<PeerConnection>;
    readonly workerDeployment: $SingleLinkAccessor<WorkerDeployment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActivePeerCount'
     */
    readonly activePeerCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConnectionId'
     */
    readonly connectionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentId'
     */
    readonly deploymentId: $PropType['string'] | undefined;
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
     *   display name: 'HubId'
     */
    readonly hubId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LastUpdatedAt'
     */
    readonly lastUpdatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastViewNumber'
     */
    readonly lastViewNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservabilityEnabled'
     */
    readonly observabilityEnabled: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HubState, HubState.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HubState.Props = keyof HubState.Props,
  > = $Osdk.Instance<HubState, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HubState.Props = keyof HubState.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HubState extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HubState';
  primaryKeyApiName: 'hubId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HubState.ObjectSet;
    props: HubState.Props;
    linksType: HubState.Links;
    strictProps: HubState.StrictProps;
    requiredProps: 'hubId';
    apiName: 'HubState';
    description: 'The shared state held by the Durable Object Hub, tracking connected peers and the last observed view.';
    displayName: 'Hub State';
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
      hubState: $ObjectMetadata.Link<PeerConnection, false>;
      workerDeployment: $ObjectMetadata.Link<WorkerDeployment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hubId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActivePeerCount'
       */
      activePeerCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConnectionId'
       */
      connectionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentId'
       */
      deploymentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HubId'
       */
      hubId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdatedAt'
       */
      lastUpdatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastViewNumber'
       */
      lastViewNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservabilityEnabled'
       */
      observabilityEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.HubState';
    status: 'ACTIVE';
    titleProperty: 'hubId';
    type: 'object';
    visibility: undefined;
  };
}

export const HubState = {
  type: 'object',
  apiName: 'HubState',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hubId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HubState',
  },
} satisfies HubState & { internalDoNotUseMetadata: { rid: string } } as HubState;
