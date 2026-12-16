export const REPO_FULL_NAME = "cloud-itonami/app-itonami-engi-node" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-engi-node-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.enginodepeerverification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEngiNode" as const;
export const ONTOLOGY_DISPLAY_NAME = "Engi Node Peer Verification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the inbound half of an engi peer deployed as a Cloudflare Worker, modelling peer connections, quorum certificate verification, witness signatures, hub state, and worker deployments." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "engiNodePeerVerificationToRepositoryAnchor",
    "fromObject": "PeerConnection",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "engiNodePeerVerificationToCanonicalParent",
    "fromObject": "PeerConnection",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/engi-node-peer-verification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PeerConnection": "connectionId",
  "QuorumCertificate": "certificateId",
  "WitnessSignature": "signatureId",
  "HubState": "hubId",
  "WorkerDeployment": "deploymentId",
  "NewViewMessage": "messageId"
} as const;
export const ACTION_BINDINGS = {
  "register-peer-connection": {
    "objectType": "PeerConnection",
    "primaryKey": "connectionId"
  },
  "verify-quorum-certificate": {
    "objectType": "QuorumCertificate",
    "primaryKey": "certificateId"
  },
  "record-new-view": {
    "objectType": "NewViewMessage",
    "primaryKey": "messageId"
  },
  "detach-peer-connection": {
    "objectType": "PeerConnection",
    "primaryKey": "connectionId"
  },
  "deploy-worker": {
    "objectType": "WorkerDeployment",
    "primaryKey": "deploymentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
