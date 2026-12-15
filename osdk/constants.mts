export const REPO_FULL_NAME = "cloud-itonami/app-itonami-engi-node" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-engi-node-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.enginodepeer" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEngiNode" as const;
export const ONTOLOGY_DISPLAY_NAME = "Engi Node Peer Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the inbound half of an engi peer deployed as a Cloudflare Worker, modelling peer connections, quorum certificate verification, and hub state." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/engi-node-peer-osdk/1" as const;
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
  "verify-quorum-certificate": {
    "objectType": "QuorumCertificate",
    "primaryKey": "certificateId"
  },
  "register-peer-connection": {
    "objectType": "PeerConnection",
    "primaryKey": "connectionId"
  },
  "deploy-worker": {
    "objectType": "WorkerDeployment",
    "primaryKey": "deploymentId"
  },
  "record-new-view": {
    "objectType": "NewViewMessage",
    "primaryKey": "messageId"
  },
  "detach-peer-connection": {
    "objectType": "PeerConnection",
    "primaryKey": "connectionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
