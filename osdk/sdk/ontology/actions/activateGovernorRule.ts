import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateGovernorRule {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleName: {
      displayName: 'RuleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleType: {
      displayName: 'RuleType';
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
   * Enables or disables a governor rule, recording the modification timestamp and triggering re-evaluation of affected phases.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly priority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly ruleName: ActionParam.PrimitiveType<'string'>;

    readonly ruleType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables or disables a governor rule, recording the modification timestamp and triggering re-evaluation of affected phases.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateGovernorRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateGovernorRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables or disables a governor rule, recording the modification timestamp and triggering re-evaluation of affected phases.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"integer">} [priority]
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"string">} ruleName
 * @param {ActionParam.PrimitiveType<"string">} ruleType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateGovernorRule extends ActionDefinition<activateGovernorRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateGovernorRule';
    description: 'Enables or disables a governor rule, recording the modification timestamp and triggering re-evaluation of affected phases.';
    displayName: 'Activate Governor Rule';
    modifiedEntities: {
      GovernorRule: {
        created: true;
        modified: false;
      };
    };
    parameters: activateGovernorRule.ParamsDefinition;
    rid: 'ri.action.activate-governor-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-governor-rule';

    signatures: activateGovernorRule.Signatures;
  };
  apiName: 'activateGovernorRule';
  type: 'action';
  unsanitizedApiName: 'activate-governor-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateGovernorRule: activateGovernorRule = {
  apiName: 'activateGovernorRule',
  type: 'action',
  unsanitizedApiName: 'activate-governor-rule',
  osdkMetadata: $osdkMetadata,
};
