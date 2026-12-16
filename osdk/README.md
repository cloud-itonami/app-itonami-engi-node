<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-engi-node — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-engi-node-v1`
- **Display Name**: Engi Node Peer Verification Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `engiNodePeerVerificationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `engiNodePeerVerificationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PeerConnection` (PK: `connectionId`) — A WebSocket peer connection managed by the Durable Object Hub, representing an inbound engi peer that has upgraded to the /peer endpoint.
- `QuorumCertificate` (PK: `certificateId`) — A quorum certificate carried inside a new-view message, containing witness signatures that must be verified by the hub.
- `WitnessSignature` (PK: `signatureId`) — An individual Ed25519 signature from a witness, embedded within a quorum certificate.
- `HubState` (PK: `hubId`) — The shared state held by the Durable Object Hub, tracking connected peers, last observed view, and deployment status.
- `WorkerDeployment` (PK: `deploymentId`) — A deployment record for the engi-node Cloudflare Worker, tracking build artifacts and deployment lifecycle.
- `NewViewMessage` (PK: `messageId`) — An inbound new-view message received by the hub, carrying a quorum certificate and view transition data.
