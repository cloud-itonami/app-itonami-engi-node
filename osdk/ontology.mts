import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPeerConnection = defineObject({
  apiName: "PeerConnection",
  displayName: "Peer Connection",
  pluralDisplayName: "Peer Connections",
  description: "A WebSocket peer connection managed by the Durable Object Hub, representing an inbound engi peer that has upgraded to the /peer endpoint.",
  primaryKeyPropertyApiName: "connectionId",
  titlePropertyApiName: "connectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    connectionId: str(),
    peerPublicKey: str(),
    connectedAt: ts(),
    isEgressPermitted: bool(),
    lastSeenViewHeight: int(),
    hubId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuorumCertificate = defineObject({
  apiName: "QuorumCertificate",
  displayName: "Quorum Certificate",
  pluralDisplayName: "Quorum Certificates",
  description: "A quorum certificate carried inside a new-view message, containing witness signatures that must be verified by the hub.",
  primaryKeyPropertyApiName: "certificateId",
  titlePropertyApiName: "certificateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    certificateId: str(),
    viewHeight: int(),
    witnessCount: int(),
    isVerified: bool(),
    verificationReason: str(),
    verifiedAt: ts(),
    connectionId: str(),
    messageId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWitnessSignature = defineObject({
  apiName: "WitnessSignature",
  displayName: "Witness Signature",
  pluralDisplayName: "Witness Signatures",
  description: "An individual Ed25519 signature from a witness, embedded within a quorum certificate.",
  primaryKeyPropertyApiName: "signatureId",
  titlePropertyApiName: "signatureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signatureId: str(),
    witnessPublicKey: str(),
    signatureBytes: str(),
    isValidAtPosition: bool(),
    certificateId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHubState = defineObject({
  apiName: "HubState",
  displayName: "Hub State",
  pluralDisplayName: "Hub States",
  description: "The shared state held by the Durable Object Hub, tracking connected peers, last observed view, and deployment status.",
  primaryKeyPropertyApiName: "hubId",
  titlePropertyApiName: "hubId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hubId: str(),
    activePeerCount: int(),
    lastObservedViewHeight: int(),
    lastObservedAt: ts(),
    isOperational: bool(),
    deploymentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A deployment record for the engi-node Cloudflare Worker, tracking build artifacts and deployment lifecycle.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    deploymentVersion: str(),
    deployedAt: ts(),
    isLive: bool(),
    compatibilityDate: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNewViewMessage = defineObject({
  apiName: "NewViewMessage",
  displayName: "New View Message",
  pluralDisplayName: "New View Messages",
  description: "An inbound new-view message received by the hub, carrying a quorum certificate and view transition data.",
  primaryKeyPropertyApiName: "messageId",
  titlePropertyApiName: "messageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    messageId: str(),
    viewHeight: int(),
    isSigned: bool(),
    receivedAt: ts(),
    sourceConnectionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPeerConnectionHasQuorumCertificate = defineLink({
  apiName: "peerConnectionHasQuorumCertificate",
  one: {
    object: objPeerConnection,
    metadata: {
      apiName: "quorumCertificates",
      displayName: "quorumCertificates",
      pluralDisplayName: "quorumCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuorumCertificate,
    metadata: {
      apiName: "sourceConnection",
      displayName: "sourceConnection",
      pluralDisplayName: "sourceConnection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "connectionId",
});

export const linkQuorumCertificateContainsWitnessSignature = defineLink({
  apiName: "quorumCertificateContainsWitnessSignature",
  one: {
    object: objQuorumCertificate,
    metadata: {
      apiName: "witnessSignatures",
      displayName: "witnessSignatures",
      pluralDisplayName: "witnessSignatures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWitnessSignature,
    metadata: {
      apiName: "parentCertificate",
      displayName: "parentCertificate",
      pluralDisplayName: "parentCertificate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "certificateId",
});

export const linkHubStateTracksPeerConnection = defineLink({
  apiName: "hubStateTracksPeerConnection",
  one: {
    object: objHubState,
    metadata: {
      apiName: "trackedConnections",
      displayName: "trackedConnections",
      pluralDisplayName: "trackedConnections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerConnection,
    metadata: {
      apiName: "trackingHub",
      displayName: "trackingHub",
      pluralDisplayName: "trackingHub",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hubId",
});

export const linkNewViewMessageCarriesQuorumCertificate = defineLink({
  apiName: "newViewMessageCarriesQuorumCertificate",
  one: {
    object: objNewViewMessage,
    metadata: {
      apiName: "carriedCertificates",
      displayName: "carriedCertificates",
      pluralDisplayName: "carriedCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuorumCertificate,
    metadata: {
      apiName: "sourceMessage",
      displayName: "sourceMessage",
      pluralDisplayName: "sourceMessage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "messageId",
});

export const linkWorkerDeploymentServesHubState = defineLink({
  apiName: "workerDeploymentServesHubState",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "servedHubStates",
      displayName: "servedHubStates",
      pluralDisplayName: "servedHubStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHubState,
    metadata: {
      apiName: "servingDeployment",
      displayName: "servingDeployment",
      pluralDisplayName: "servingDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "engiNodePeerVerificationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "engiNodePeerVerificationGovernedRecords",
      displayName: "engiNodePeerVerificationGovernedRecords",
      pluralDisplayName: "engiNodePeerVerificationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerConnection,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "engiNodePeerVerificationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "engiNodePeerVerificationDomainItems",
      displayName: "engiNodePeerVerificationDomainItems",
      pluralDisplayName: "engiNodePeerVerificationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerConnection,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPeerConnection = defineCreateObjectAction({
  objectType: objPeerConnection,
  apiName: "register-peer-connection",
  displayName: "Register Peer Connection",
  description: "Registers a new inbound peer connection when a WebSocket upgrade is accepted on the /peer endpoint, recording the peer's public key and connection timestamp.",
  status: "active",
  parameterConfiguration: {
    connectionId: reqStr(),
    peerPublicKey: reqStr(),
    connectedAt: reqTs(),
    isEgressPermitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyQuorumCertificate = defineCreateObjectAction({
  objectType: objQuorumCertificate,
  apiName: "verify-quorum-certificate",
  displayName: "Verify Quorum Certificate",
  description: "Verifies all witness signatures in a quorum certificate using WebCrypto Ed25519, recording the pass/fail verdict and reason.",
  status: "active",
  parameterConfiguration: {
    certificateId: reqStr(),
    viewHeight: reqInt(),
    witnessCount: reqInt(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordNewView = defineCreateObjectAction({
  objectType: objNewViewMessage,
  apiName: "record-new-view",
  displayName: "Record New View",
  description: "Records an inbound new-view message, linking it to the source peer connection and its carried quorum certificate.",
  status: "active",
  parameterConfiguration: {
    messageId: reqStr(),
    viewHeight: reqInt(),
    isSigned: reqBool(),
    receivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetachPeerConnection = defineCreateObjectAction({
  objectType: objPeerConnection,
  apiName: "detach-peer-connection",
  displayName: "Detach Peer Connection",
  description: "Marks a peer connection as detached when the WebSocket closes or the peer fails to respond within the keepalive window.",
  status: "active",
  parameterConfiguration: {
    connectionId: reqStr(),
    peerPublicKey: reqStr(),
    connectedAt: reqTs(),
    isEgressPermitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWorker = defineCreateObjectAction({
  objectType: objWorkerDeployment,
  apiName: "deploy-worker",
  displayName: "Deploy Worker",
  description: "Records a new worker deployment after amu compilation and wrangler deploy, tracking the artifact version and compatibility date.",
  status: "active",
  parameterConfiguration: {
    deploymentId: reqStr(),
    deploymentVersion: reqStr(),
    deployedAt: reqTs(),
    isLive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
