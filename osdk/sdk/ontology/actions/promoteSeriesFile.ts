import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteSeriesFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    endYear: {
      displayName: 'EndYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isSinglePage: {
      displayName: 'IsSinglePage';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationCount: {
      displayName: 'ObservationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    seriesSlug: {
      displayName: 'SeriesSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startYear: {
      displayName: 'StartYear';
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
   * Mark a time-series file as the canonical multi-year source for an indicator.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endYear: ActionParam.PrimitiveType<'integer'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSinglePage?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly seriesSlug: ActionParam.PrimitiveType<'string'>;

    readonly startYear: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a time-series file as the canonical multi-year source for an indicator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteSeriesFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteSeriesFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a time-series file as the canonical multi-year source for an indicator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} endYear
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSinglePage]
 * @param {ActionParam.PrimitiveType<"integer">} [observationCount]
 * @param {ActionParam.PrimitiveType<"string">} seriesSlug
 * @param {ActionParam.PrimitiveType<"integer">} startYear
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteSeriesFile extends ActionDefinition<promoteSeriesFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteSeriesFile';
    description: 'Mark a time-series file as the canonical multi-year source for an indicator.';
    displayName: 'Promote Series File';
    modifiedEntities: {
      WdiSeriesFile: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteSeriesFile.ParamsDefinition;
    rid: 'ri.action.promote-series-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-series-file';

    signatures: promoteSeriesFile.Signatures;
  };
  apiName: 'promoteSeriesFile';
  type: 'action';
  unsanitizedApiName: 'promote-series-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteSeriesFile: promoteSeriesFile = {
  apiName: 'promoteSeriesFile',
  type: 'action',
  unsanitizedApiName: 'promote-series-file',
  osdkMetadata: $osdkMetadata,
};
