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

export const objWdiIndicator = defineObject({
  apiName: "WdiIndicator",
  displayName: "WDI Indicator",
  pluralDisplayName: "WDI Indicators",
  description: "A World Bank WDI indicator code and its metadata, registered in the source catalog for energy-transition tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indicatorCode: str(),
    indicatorTitle: str(),
    catalogEntry: str(),
    latestAvailableYear: int(),
    isActive: bool(),
    registeredAt: ts(),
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

export const objWdiSnapshot = defineObject({
  apiName: "WdiSnapshot",
  displayName: "WDI Snapshot",
  pluralDisplayName: "WDI Snapshots",
  description: "A single-year WDI data snapshot captured from the World Bank API for a specific indicator and year.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDate: str(),
    indicatorCode: str(),
    observationYear: int(),
    sha256Digest: str(),
    isVerified: bool(),
    capturedAt: ts(),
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

export const objWdiSeriesFile = defineObject({
  apiName: "WdiSeriesFile",
  displayName: "WDI Series File",
  pluralDisplayName: "WDI Series Files",
  description: "A time-series file covering 2000-2023 for a single WDI indicator, stored in raw/wdi-series/.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fileName: str(),
    indicatorCode: str(),
    startYear: int(),
    endYear: int(),
    sha256Digest: str(),
    isPromoted: bool(),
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

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A row in raw/source-catalog.edn recording indicator codes, observation years, and SHA-256 digests for provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indicatorCode: str(),
    observationYear: int(),
    sha256Digest: str(),
    catalogSection: str(),
    isVerified: bool(),
    verifiedAt: ts(),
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

export const objYataverseReceipt = defineObject({
  apiName: "YataverseReceipt",
  displayName: "Yataverse Receipt",
  pluralDisplayName: "Yataverse Receipts",
  description: "A receipt from the Yataverse storage layer confirming content-addressable persistence of a raw file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentAddress: str(),
    sourcePath: str(),
    sha256Digest: str(),
    isStored: bool(),
    storedAt: ts(),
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

export const objEnergyTransitionMetric = defineObject({
  apiName: "EnergyTransitionMetric",
  displayName: "Energy Transition Metric",
  pluralDisplayName: "Energy Transition Metrics",
  description: "A computed metric derived from multiple WDI indicators to assess energy transition progress across countries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    computationDate: str(),
    sourceIndicators: str(),
    isFinal: bool(),
    computedAt: ts(),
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

export const linkIndicatorHasSnapshot = defineLink({
  apiName: "indicatorHasSnapshot",
  one: {
    object: objWdiIndicator,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWdiSnapshot,
    metadata: {
      apiName: "indicator",
      displayName: "indicator",
      pluralDisplayName: "indicator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndicatorHasSeriesFile = defineLink({
  apiName: "indicatorHasSeriesFile",
  one: {
    object: objWdiIndicator,
    metadata: {
      apiName: "seriesFiles",
      displayName: "seriesFiles",
      pluralDisplayName: "seriesFiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWdiSeriesFile,
    metadata: {
      apiName: "indicator",
      displayName: "indicator",
      pluralDisplayName: "indicator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryReferencesIndicator = defineLink({
  apiName: "catalogEntryReferencesIndicator",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "referencedIndicators",
      displayName: "referencedIndicators",
      pluralDisplayName: "referencedIndicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWdiIndicator,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotHasYataverseReceipt = defineLink({
  apiName: "snapshotHasYataverseReceipt",
  one: {
    object: objWdiSnapshot,
    metadata: {
      apiName: "receipts",
      displayName: "receipts",
      pluralDisplayName: "receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYataverseReceipt,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMetricDerivedFromIndicators = defineLink({
  apiName: "metricDerivedFromIndicators",
  one: {
    object: objEnergyTransitionMetric,
    metadata: {
      apiName: "sourceIndicatorsViaMetricDerivedFromIndicators",
      displayName: "sourceIndicatorsViaMetricDerivedFromIndicators",
      pluralDisplayName: "sourceIndicatorsViaMetricDerivedFromIndicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWdiIndicator,
    metadata: {
      apiName: "derivedMetrics",
      displayName: "derivedMetrics",
      pluralDisplayName: "derivedMetrics",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "wdiEnergySnapshotToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "wdiEnergySnapshotGovernedRecords",
      displayName: "wdiEnergySnapshotGovernedRecords",
      pluralDisplayName: "wdiEnergySnapshotGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWdiIndicator,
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
  apiName: "wdiEnergySnapshotToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "wdiEnergySnapshotDomainItems",
      displayName: "wdiEnergySnapshotDomainItems",
      pluralDisplayName: "wdiEnergySnapshotDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWdiIndicator,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterWdiIndicator = defineCreateObjectAction({
  objectType: objWdiIndicator,
  apiName: "register-wdi-indicator",
  displayName: "Register WDI Indicator",
  description: "Register a new WDI indicator code and metadata into the source catalog for energy-transition tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorCode: reqStr(),
    indicatorTitle: reqStr(),
    catalogEntry: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestWdiSnapshot = defineCreateObjectAction({
  objectType: objWdiSnapshot,
  apiName: "ingest-wdi-snapshot",
  displayName: "Ingest WDI Snapshot",
  description: "Ingest a single-year WDI data snapshot from api.worldbank.org, computing SHA-256 digest and linking to the Yataverse receipt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDate: reqStr(),
    indicatorCode: reqStr(),
    observationYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteSeriesFile = defineCreateObjectAction({
  objectType: objWdiSeriesFile,
  apiName: "promote-series-file",
  displayName: "Promote Series File",
  description: "Promote a time-series file from raw/wdi-series/ into the active source catalog with integrity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fileName: reqStr(),
    indicatorCode: reqStr(),
    startYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySourceCatalogEntry = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "verify-source-catalog-entry",
  displayName: "Verify Source Catalog Entry",
  description: "Verify a source catalog entry by recomputing SHA-256 digest against the stored raw file and confirming integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorCode: reqStr(),
    observationYear: reqInt(),
    sha256Digest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeEnergyTransitionMetric = defineCreateObjectAction({
  objectType: objEnergyTransitionMetric,
  apiName: "compute-energy-transition-metric",
  displayName: "Compute Energy Transition Metric",
  description: "Compute an energy transition metric from linked WDI indicators, producing a final or provisional assessment value.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    computationDate: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
