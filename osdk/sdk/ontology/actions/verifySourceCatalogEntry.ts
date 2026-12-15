import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySourceCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apiEndpoint: {
      displayName: 'ApiEndpoint';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogType: {
      displayName: 'CatalogType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filePath: {
      displayName: 'FilePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    observationYear: {
      displayName: 'ObservationYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sha256Checksum: {
      displayName: 'Sha256Checksum';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Recompute SHA-256 checksum and confirm integrity of a catalog entry against stored file.
   */
  export interface Params {
    readonly apiEndpoint?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observationYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sha256Checksum: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute SHA-256 checksum and confirm integrity of a catalog entry against stored file.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySourceCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySourceCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute SHA-256 checksum and confirm integrity of a catalog entry against stored file.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [apiEndpoint]
 * @param {ActionParam.PrimitiveType<"string">} catalogType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [observationYear]
 * @param {ActionParam.PrimitiveType<"string">} sha256Checksum
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifySourceCatalogEntry extends ActionDefinition<verifySourceCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySourceCatalogEntry';
    description: 'Recompute SHA-256 checksum and confirm integrity of a catalog entry against stored file.';
    displayName: 'Verify Source Catalog Entry';
    modifiedEntities: {
      SourceCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySourceCatalogEntry.ParamsDefinition;
    rid: 'ri.action.verify-source-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-source-catalog-entry';

    signatures: verifySourceCatalogEntry.Signatures;
  };
  apiName: 'verifySourceCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'verify-source-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySourceCatalogEntry: verifySourceCatalogEntry = {
  apiName: 'verifySourceCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'verify-source-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
