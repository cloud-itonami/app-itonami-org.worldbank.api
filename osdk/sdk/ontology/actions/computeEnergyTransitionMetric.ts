import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeEnergyTransitionMetric {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    fossilShareValue: {
      displayName: 'FossilShareValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    gdpPerCapitaValue: {
      displayName: 'GdpPerCapitaValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metricName: {
      displayName: 'MetricName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nuclearShareValue: {
      displayName: 'NuclearShareValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    renewableShareValue: {
      displayName: 'RenewableShareValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Derive an energy transition metric from linked WDI indicators and snapshot data.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fossilShareValue: ActionParam.PrimitiveType<'double'>;

    readonly gdpPerCapitaValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly metricName: ActionParam.PrimitiveType<'string'>;

    readonly nuclearShareValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly renewableShareValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derive an energy transition metric from linked WDI indicators and snapshot data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeEnergyTransitionMetric.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeEnergyTransitionMetric.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derive an energy transition metric from linked WDI indicators and snapshot data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fossilShareValue
 * @param {ActionParam.PrimitiveType<"double">} [gdpPerCapitaValue]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} metricName
 * @param {ActionParam.PrimitiveType<"double">} [nuclearShareValue]
 * @param {ActionParam.PrimitiveType<"double">} renewableShareValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeEnergyTransitionMetric extends ActionDefinition<computeEnergyTransitionMetric.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeEnergyTransitionMetric';
    description: 'Derive an energy transition metric from linked WDI indicators and snapshot data.';
    displayName: 'Compute Energy Transition Metric';
    modifiedEntities: {
      EnergyTransitionMetric: {
        created: true;
        modified: false;
      };
    };
    parameters: computeEnergyTransitionMetric.ParamsDefinition;
    rid: 'ri.action.compute-energy-transition-metric';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-energy-transition-metric';

    signatures: computeEnergyTransitionMetric.Signatures;
  };
  apiName: 'computeEnergyTransitionMetric';
  type: 'action';
  unsanitizedApiName: 'compute-energy-transition-metric';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeEnergyTransitionMetric: computeEnergyTransitionMetric = {
  apiName: 'computeEnergyTransitionMetric',
  type: 'action',
  unsanitizedApiName: 'compute-energy-transition-metric',
  osdkMetadata: $osdkMetadata,
};
