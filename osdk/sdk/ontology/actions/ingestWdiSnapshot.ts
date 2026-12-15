import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestWdiSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryCount: {
      displayName: 'CountryCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDiffFile: {
      displayName: 'IsDiffFile';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseStatus: {
      displayName: 'ResponseStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    snapshotYear: {
      displayName: 'SnapshotYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Record a new single-year WDI snapshot file and link it to its catalog entry.
   */
  export interface Params {
    readonly countryCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDiffFile?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly snapshotYear: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new single-year WDI snapshot file and link it to its catalog entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestWdiSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestWdiSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new single-year WDI snapshot file and link it to its catalog entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} countryCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDiffFile]
 * @param {ActionParam.PrimitiveType<"string">} [responseStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotDate
 * @param {ActionParam.PrimitiveType<"integer">} snapshotYear
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestWdiSnapshot extends ActionDefinition<ingestWdiSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestWdiSnapshot';
    description: 'Record a new single-year WDI snapshot file and link it to its catalog entry.';
    displayName: 'Ingest WDI Snapshot';
    modifiedEntities: {
      WdiSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestWdiSnapshot.ParamsDefinition;
    rid: 'ri.action.ingest-wdi-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-wdi-snapshot';

    signatures: ingestWdiSnapshot.Signatures;
  };
  apiName: 'ingestWdiSnapshot';
  type: 'action';
  unsanitizedApiName: 'ingest-wdi-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestWdiSnapshot: ingestWdiSnapshot = {
  apiName: 'ingestWdiSnapshot',
  type: 'action',
  unsanitizedApiName: 'ingest-wdi-snapshot',
  osdkMetadata: $osdkMetadata,
};
