export const REPO_FULL_NAME = "cloud-itonami/app-itonami-org.worldbank.api" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-org-worldbank-api-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wdienergysnapshot" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrgWorldbankApi" as const;
export const ONTOLOGY_DISPLAY_NAME = "World Bank WDI Energy Snapshot Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving, cataloging, and governing World Bank World Development Indicators energy snapshots ingested via api.worldbank.org and tracked through DataLad datasets and Yataverse receipts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "wdiEnergySnapshotToRepositoryAnchor",
    "fromObject": "WdiIndicator",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "wdiEnergySnapshotToCanonicalParent",
    "fromObject": "WdiIndicator",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/wdi-energy-snapshot-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WdiIndicator": "entityId",
  "WdiSnapshot": "entityId",
  "WdiSeriesFile": "entityId",
  "SourceCatalogEntry": "entityId",
  "YataverseReceipt": "entityId",
  "EnergyTransitionMetric": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-wdi-indicator": {
    "objectType": "WdiIndicator",
    "primaryKey": "entityId"
  },
  "ingest-wdi-snapshot": {
    "objectType": "WdiSnapshot",
    "primaryKey": "entityId"
  },
  "promote-series-file": {
    "objectType": "WdiSeriesFile",
    "primaryKey": "entityId"
  },
  "verify-source-catalog-entry": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entityId"
  },
  "compute-energy-transition-metric": {
    "objectType": "EnergyTransitionMetric",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
