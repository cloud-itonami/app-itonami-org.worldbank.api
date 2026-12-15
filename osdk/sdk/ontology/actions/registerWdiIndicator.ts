import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWdiIndicator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    categoryGroup: {
      displayName: 'CategoryGroup';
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
    firstObservationYear: {
      displayName: 'FirstObservationYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indicatorCode: {
      displayName: 'IndicatorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indicatorTitle: {
      displayName: 'IndicatorTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEnergyRelated: {
      displayName: 'IsEnergyRelated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
      multiplicity: false;
      nullable: true;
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
   * Register a new WDI indicator code and metadata into the ontology from the source catalog.
   */
  export interface Params {
    readonly categoryGroup: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstObservationYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indicatorCode: ActionParam.PrimitiveType<'string'>;

    readonly indicatorTitle: ActionParam.PrimitiveType<'string'>;

    readonly isEnergyRelated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly unitOfMeasure?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new WDI indicator code and metadata into the ontology from the source catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWdiIndicator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWdiIndicator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new WDI indicator code and metadata into the ontology from the source catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} categoryGroup
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [firstObservationYear]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} indicatorCode
 * @param {ActionParam.PrimitiveType<"string">} indicatorTitle
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnergyRelated]
 * @param {ActionParam.PrimitiveType<"string">} [unitOfMeasure]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerWdiIndicator extends ActionDefinition<registerWdiIndicator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWdiIndicator';
    description: 'Register a new WDI indicator code and metadata into the ontology from the source catalog.';
    displayName: 'Register WDI Indicator';
    modifiedEntities: {
      WdiIndicator: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWdiIndicator.ParamsDefinition;
    rid: 'ri.action.register-wdi-indicator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-wdi-indicator';

    signatures: registerWdiIndicator.Signatures;
  };
  apiName: 'registerWdiIndicator';
  type: 'action';
  unsanitizedApiName: 'register-wdi-indicator';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWdiIndicator: registerWdiIndicator = {
  apiName: 'registerWdiIndicator',
  type: 'action',
  unsanitizedApiName: 'register-wdi-indicator',
  osdkMetadata: $osdkMetadata,
};
