<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-org.worldbank.api — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-org-worldbank-api-v1`
- **Display Name**: World Bank WDI Energy Snapshot Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `wdiEnergySnapshotToRepositoryAnchor` -> `gov.RepositoryAnchor`, `wdiEnergySnapshotToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WdiIndicator` (PK: `entityId`) — A World Bank WDI indicator code and its metadata, registered in the source catalog for energy-transition tracking.
- `WdiSnapshot` (PK: `entityId`) — A single-year WDI data snapshot captured from the World Bank API for a specific indicator and year.
- `WdiSeriesFile` (PK: `entityId`) — A time-series file covering 2000-2023 for a single WDI indicator, stored in raw/wdi-series/.
- `SourceCatalogEntry` (PK: `entityId`) — A row in raw/source-catalog.edn recording indicator codes, observation years, and SHA-256 digests for provenance tracking.
- `YataverseReceipt` (PK: `entityId`) — A receipt from the Yataverse storage layer confirming content-addressable persistence of a raw file.
- `EnergyTransitionMetric` (PK: `entityId`) — A computed metric derived from multiple WDI indicators to assess energy transition progress across countries.
