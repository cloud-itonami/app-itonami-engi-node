import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-engi-node under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPeerConnection = defineObject({
  apiName: "PeerConnection",
  displayName: "Peer Connection",
  pluralDisplayName: "Peer Connections",
  description: "A WebSocket peer connection held by the engi-node Worker, representing one remote engi peer attached to the hub.",
  primaryKeyPropertyApiName: "connectionId",
  titlePropertyApiName: "connectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    connectionId: str(),
    peerId: str(),
    connectedAt: ts(),
    lastSeenAt: ts(),
    isActive: bool(),
    messageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuorumCertificate = defineObject({
  apiName: "QuorumCertificate",
  displayName: "Quorum Certificate",
  pluralDisplayName: "Quorum Certificates",
  description: "A signed quorum certificate carried by a new-view message, verified by the hub via WebCrypto Ed25519 signatures.",
  primaryKeyPropertyApiName: "certificateId",
  titlePropertyApiName: "certificateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    certificateId: str(),
    viewNumber: int(),
    witnessCount: int(),
    isVerified: bool(),
    verificationReason: str(),
    verifiedAt: ts(),
    messageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWitnessSignature = defineObject({
  apiName: "WitnessSignature",
  displayName: "Witness Signature",
  pluralDisplayName: "Witness Signatures",
  description: "An individual Ed25519 signature from a witness, bound into the signed payload of a quorum certificate.",
  primaryKeyPropertyApiName: "signatureId",
  titlePropertyApiName: "signatureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signatureId: str(),
    witnessId: str(),
    isValid: bool(),
    isBoundToPayload: bool(),
    certificateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHubState = defineObject({
  apiName: "HubState",
  displayName: "Hub State",
  pluralDisplayName: "Hub States",
  description: "The shared state held by the Durable Object Hub, tracking connected peers and the last observed view.",
  primaryKeyPropertyApiName: "hubId",
  titlePropertyApiName: "hubId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hubId: str(),
    lastViewNumber: int(),
    activePeerCount: int(),
    observabilityEnabled: bool(),
    lastUpdatedAt: ts(),
    connectionId: str(),
    deploymentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerDeployment = defineObject({
  apiName: "WorkerDeployment",
  displayName: "Worker Deployment",
  pluralDisplayName: "Worker Deployments",
  description: "A deployment of the engi-node Cloudflare Worker, tracking build and deploy lifecycle.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    workerName: str(),
    compatibilityDate: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNewViewMessage = defineObject({
  apiName: "NewViewMessage",
  displayName: "New View Message",
  pluralDisplayName: "New View Messages",
  description: "An inbound new-view message received by the engi-node, carrying a quorum certificate for verification.",
  primaryKeyPropertyApiName: "messageId",
  titlePropertyApiName: "messageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    messageId: str(),
    viewNumber: int(),
    isSigned: bool(),
    receivedAt: ts(),
    sourcePeerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPeerConnectionHolds = defineLink({
  apiName: "peerConnectionHolds",
  one: {
    object: objPeerConnection,
    metadata: {
      apiName: "peerConnections",
      displayName: "peerConnections",
      pluralDisplayName: "peerConnections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHubState,
    metadata: {
      apiName: "hubState",
      displayName: "hubState",
      pluralDisplayName: "hubState",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "connectionId",
});

export const linkQuorumCertificateContains = defineLink({
  apiName: "quorumCertificateContains",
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
      apiName: "quorumCertificate",
      displayName: "quorumCertificate",
      pluralDisplayName: "quorumCertificate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "certificateId",
});

export const linkNewViewMessageCarries = defineLink({
  apiName: "newViewMessageCarries",
  one: {
    object: objNewViewMessage,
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
      apiName: "newViewMessage",
      displayName: "newViewMessage",
      pluralDisplayName: "newViewMessage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "messageId",
});

export const linkWorkerDeploymentServes = defineLink({
  apiName: "workerDeploymentServes",
  one: {
    object: objWorkerDeployment,
    metadata: {
      apiName: "hubStates",
      displayName: "hubStates",
      pluralDisplayName: "hubStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHubState,
    metadata: {
      apiName: "workerDeployment",
      displayName: "workerDeployment",
      pluralDisplayName: "workerDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const linkNewViewMessageFrom = defineLink({
  apiName: "newViewMessageFrom",
  one: {
    object: objNewViewMessage,
    metadata: {
      apiName: "newViewMessages",
      displayName: "newViewMessages",
      pluralDisplayName: "newViewMessages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPeerConnection,
    metadata: {
      apiName: "peerConnection",
      displayName: "peerConnection",
      pluralDisplayName: "peerConnection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "messageId",
});

export const actionVerifyQuorumCertificate = defineCreateObjectAction({
  objectType: objQuorumCertificate,
  apiName: "verify-quorum-certificate",
  displayName: "Verify Quorum Certificate",
  description: "Verify all Ed25519 signatures in a quorum certificate using WebCrypto and record the verdict.",
  status: "active",
  parameterConfiguration: {
    certificateId: reqStr(),
    viewNumber: reqInt(),
    witnessCount: reqInt(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPeerConnection = defineCreateObjectAction({
  objectType: objPeerConnection,
  apiName: "register-peer-connection",
  displayName: "Register Peer Connection",
  description: "Register a new WebSocket peer connection in the hub state when a peer dials in.",
  status: "active",
  parameterConfiguration: {
    connectionId: reqStr(),
    peerId: reqStr(),
    connectedAt: reqTs(),
    lastSeenAt: reqTs(),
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
  description: "Compile the WASM target and deploy the engi-node Worker to Cloudflare via wrangler.",
  status: "active",
  parameterConfiguration: {
    deploymentId: reqStr(),
    workerName: reqStr(),
    compatibilityDate: reqStr(),
    isDeployed: reqBool(),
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
  description: "Record an inbound new-view message and update the hub's last observed view number.",
  status: "active",
  parameterConfiguration: {
    messageId: reqStr(),
    viewNumber: reqInt(),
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
  description: "Mark a peer connection as inactive when the WebSocket closes or the peer disconnects.",
  status: "active",
  parameterConfiguration: {
    connectionId: reqStr(),
    peerId: reqStr(),
    connectedAt: reqTs(),
    lastSeenAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
