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
  description: "Common governed interface for cloud-itonami/app-itonami-org.worldbank.api under ADR-2608130100 and ADR-0093.",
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

export const objWdiIndicator = defineObject({
  apiName: "WdiIndicator",
  displayName: "WDI Indicator",
  pluralDisplayName: "WDI Indicators",
  description: "A single World Development Indicator tracked by the API, identified by its official indicator code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indicatorCode: str(),
    indicatorTitle: str(),
    categoryGroup: str(),
    unitOfMeasure: str(),
    isEnergyRelated: bool(),
    firstObservationYear: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A row in raw/source-catalog.edn recording indicator code, observation year, and SHA-256 checksum for a stored file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogType: str(),
    filePath: str(),
    sha256Checksum: str(),
    observationYear: int(),
    apiEndpoint: str(),
    ingestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWdiSnapshot = defineObject({
  apiName: "WdiSnapshot",
  displayName: "WDI Snapshot",
  pluralDisplayName: "WDI Snapshots",
  description: "A single-year snapshot file stored under raw/wdi/ containing API response data for one indicator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotYear: int(),
    snapshotDate: ts(),
    countryCount: int(),
    isDiffFile: bool(),
    responseStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWdiSeriesFile = defineObject({
  apiName: "WdiSeriesFile",
  displayName: "WDI Series File",
  pluralDisplayName: "WDI Series Files",
  description: "A time-series file under raw/wdi-series/ containing multi-year data for one indicator from 2000 to 2023.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seriesSlug: str(),
    startYear: int(),
    endYear: int(),
    observationCount: int(),
    isSinglePage: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYataverseReceipt = defineObject({
  apiName: "YataverseReceipt",
  displayName: "Yataverse Receipt",
  pluralDisplayName: "Yataverse Receipts",
  description: "A receipt stored under storage/yataverse-receipts/ recording content-addressable storage metadata for a dataset file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptPath: str(),
    sourceFileRef: str(),
    contentHash: str(),
    storedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyTransitionMetric = defineObject({
  apiName: "EnergyTransitionMetric",
  displayName: "Energy Transition Metric",
  pluralDisplayName: "Energy Transition Metrics",
  description: "A derived metric tracking energy transition progress across countries using WDI indicators.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    renewableShareValue: dbl(),
    fossilShareValue: dbl(),
    nuclearShareValue: dbl(),
    gdpPerCapitaValue: dbl(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIndicatorHasCatalogEntry = defineLink({
  apiName: "indicatorHasCatalogEntry",
  one: {
    object: objWdiIndicator,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "indicator",
      displayName: "indicator",
      pluralDisplayName: "indicator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryCoversSnapshot = defineLink({
  apiName: "catalogEntryCoversSnapshot",
  one: {
    object: objSourceCatalogEntry,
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
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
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

export const linkIndicatorFeedsEnergyMetric = defineLink({
  apiName: "indicatorFeedsEnergyMetric",
  one: {
    object: objWdiIndicator,
    metadata: {
      apiName: "contributingIndicators",
      displayName: "contributingIndicators",
      pluralDisplayName: "contributingIndicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergyTransitionMetric,
    metadata: {
      apiName: "metric",
      displayName: "metric",
      pluralDisplayName: "metric",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterWdiIndicator = defineCreateObjectAction({
  objectType: objWdiIndicator,
  apiName: "register-wdi-indicator",
  displayName: "Register WDI Indicator",
  description: "Register a new WDI indicator code and metadata into the ontology from the source catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorCode: reqStr(),
    indicatorTitle: reqStr(),
    categoryGroup: reqStr(),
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
  description: "Recompute SHA-256 checksum and confirm integrity of a catalog entry against stored file.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogType: reqStr(),
    filePath: reqStr(),
    sha256Checksum: reqStr(),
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
  description: "Record a new single-year WDI snapshot file and link it to its catalog entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotYear: reqInt(),
    snapshotDate: reqTs(),
    countryCount: reqInt(),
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
  description: "Mark a time-series file as the canonical multi-year source for an indicator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seriesSlug: reqStr(),
    startYear: reqInt(),
    endYear: reqInt(),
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
  description: "Derive an energy transition metric from linked WDI indicators and snapshot data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    renewableShareValue: reqDbl(),
    fossilShareValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
